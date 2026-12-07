import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  MessageSquare,
  ArrowUpRight,
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  MODULAR_SYSTEMS,
  RECENT_PROJECTS,
  STUDIO_LOCATIONS,
  STUDIO_CONTACT,
  type CategoryId,
  type CategoryLabel,
  type RecentProject,
} from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';

/* -------------------------------------------------------------------------- */
/* 1. Book Studio / Factory Visit Modal                                       */
/* -------------------------------------------------------------------------- */
interface BookVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookVisitModal({ isOpen, onClose }: BookVisitModalProps) {
  const [studioCity, setStudioCity] = useState(STUDIO_LOCATIONS[0].city);
  const [visitDate, setVisitDate] = useState('2026-12-14');
  const [timeSlot, setTimeSlot] = useState('11:30 AM – 12:30 PM');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!visitorName.trim() || !visitorPhone.trim()) return;
    setBookingCode(`VST-${Math.floor(10000 + Math.random() * 90000)}`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-visit-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-surface-container border border-outline p-5 md:p-7 rounded-none max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline mb-5">
          <div>
            <p className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze">
              Private Consultation
            </p>
            <h2
              id="book-visit-title"
              className="font-headline text-[26px] leading-[30px] font-medium text-on-surface mt-1"
            >
              Book Experience Centre Visit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-11 h-11 inline-flex items-center justify-center border border-outline text-on-surface-muted hover:text-on-surface hover:border-brushed-bronze cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {bookingCode ? (
          <div className="space-y-4">
            <div className="bg-surface-container-low border border-brushed-bronze/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-brushed-bronze">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold uppercase tracking-wider tabular-nums">
                  Visit Reserved · {bookingCode}
                </span>
              </div>
              <p className="font-body text-[13px] text-on-surface">
                {visitorName}, your private joinery walkthrough is scheduled at{' '}
                <strong className="font-semibold">{studioCity}</strong> on{' '}
                <span className="tabular-nums">{visitDate}</span> ({timeSlot}).
              </p>
              <p className="font-body text-[12px] text-on-surface-muted">
                A material swatch box and calendar invite will be shared to {visitorPhone}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setBookingCode(null);
                onClose();
              }}
              className="w-full min-h-[44px] bg-brushed-bronze text-on-brushed-bronze font-label text-[12px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                Experience Centre
              </span>
              <select
                value={studioCity}
                onChange={(e) => setStudioCity(e.target.value)}
                className="w-full min-h-[44px] bg-surface-container-low border border-outline text-on-surface px-3.5 py-2.5 font-body text-[13px] focus:border-brushed-bronze focus:outline-none"
              >
                {STUDIO_LOCATIONS.map((loc) => (
                  <option key={loc.city} value={loc.city}>
                    {loc.city}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                  Preferred Date
                </span>
                <input
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full min-h-[44px] bg-surface-container-low border border-outline text-on-surface px-3.5 py-2.5 font-body text-[13px] focus:border-brushed-bronze focus:outline-none tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                  Time Slot
                </span>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full min-h-[44px] bg-surface-container-low border border-outline text-on-surface px-3.5 py-2.5 font-body text-[13px] focus:border-brushed-bronze focus:outline-none tabular-nums"
                >
                  <option value="11:30 AM – 12:30 PM">11:30 AM – 12:30 PM</option>
                  <option value="02:30 PM – 03:30 PM">02:30 PM – 03:30 PM</option>
                  <option value="05:00 PM – 06:00 PM">05:00 PM – 06:00 PM</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Rohan Kapoor"
                  className="w-full min-h-[44px] bg-surface-container-low border border-outline text-on-surface placeholder-on-surface-muted/60 px-3.5 py-2.5 font-body text-[13px] focus:border-brushed-bronze focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                  WhatsApp / Phone
                </span>
                <input
                  type="tel"
                  required
                  value={visitorPhone}
                  onChange={(e) => setVisitorPhone(e.target.value)}
                  placeholder="+91 98200 12345"
                  className="w-full min-h-[44px] bg-surface-container-low border border-outline text-on-surface placeholder-on-surface-muted/60 px-3.5 py-2.5 font-body text-[13px] focus:border-brushed-bronze focus:outline-none tabular-nums"
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] bg-brushed-bronze text-on-brushed-bronze font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-on-bronze-subtle transition-colors cursor-pointer mt-1"
            >
              Confirm Studio Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. WhatsApp Concierge Modal                                                */
/* -------------------------------------------------------------------------- */
interface WhatsAppModalProps {
  isOpen: boolean;
  initialCategory: CategoryLabel;
  onClose: () => void;
}

export function WhatsAppModal({
  isOpen,
  initialCategory,
  onClose,
}: WhatsAppModalProps) {
  const [category, setCategory] = useState<CategoryLabel>(initialCategory);
  const [city, setCity] = useState('Mumbai');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const messageText = `Hello Atelier Kora Concierge, I would like finish samples, pricing bands, and a Leica laser survey slot for ${category} in ${city}.`;
  const waUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    messageText
  )}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-surface-container border border-outline p-5 md:p-6 rounded-none"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline mb-4">
          <div>
            <p className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze">
              Direct Studio Concierge
            </p>
            <h2
              id="whatsapp-modal-title"
              className="font-headline text-[24px] leading-[28px] font-medium text-on-surface mt-1"
            >
              Enquire on WhatsApp
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-11 h-11 inline-flex items-center justify-center border border-outline text-on-surface-muted hover:text-on-surface hover:border-brushed-bronze cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                Collection
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryLabel)}
                className="min-h-[44px] bg-surface-container-low border border-outline text-on-surface px-3 py-2 font-body text-[13px] focus:border-brushed-bronze focus:outline-none"
              >
                {MODULAR_SYSTEMS.map((sys) => (
                  <option key={sys.id} value={sys.label}>
                    {sys.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-muted">
                Project City
              </span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="min-h-[44px] bg-surface-container-low border border-outline text-on-surface px-3 py-2 font-body text-[13px] focus:border-brushed-bronze focus:outline-none"
              />
            </label>
          </div>

          <div className="bg-surface-container-low border border-outline p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                Prepared Enquiry Brief
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 font-label text-[10px] uppercase tracking-wider text-brushed-bronze hover:text-on-bronze-subtle cursor-pointer"
              >
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <p className="font-body text-[12px] leading-[18px] text-on-surface">
              {messageText}
            </p>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald font-label text-[13px] font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Open WhatsApp Chat</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <p className="font-body text-[11px] text-center text-on-surface-muted tabular-nums">
            Studio Line: {STUDIO_CONTACT.phoneDisplay} · Avg. response under 15 mins
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Project Showcase Lightbox Modal                                         */
/* -------------------------------------------------------------------------- */
interface ProjectLightboxModalProps {
  project: RecentProject | null;
  onClose: () => void;
  onRequestSimilar: (category: CategoryLabel) => void;
}

export function ProjectLightboxModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectLightboxModalProps) {
  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-surface-container border border-outline rounded-none overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="relative h-64 sm:h-80 w-full shrink-0">
          <ArchitecturalImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project view"
            className="absolute top-3 right-3 w-11 h-11 inline-flex items-center justify-center bg-matte-obsidian/85 border border-outline text-on-surface hover:border-brushed-bronze cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 md:p-6 overflow-y-auto space-y-4">
          <div>
            <p className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze">
              {project.category} · {project.location} · {project.completionYear}
            </p>
            <h2
              id="project-modal-title"
              className="font-headline text-[26px] leading-[30px] font-medium text-on-surface mt-1"
            >
              {project.title}
            </h2>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3 border-y border-outline">
            <div>
              <dt className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                Dimensions &amp; Layout
              </dt>
              <dd className="font-body text-[13px] text-on-surface mt-0.5 tabular-nums">
                {project.dimensions}
              </dd>
            </div>
            <div>
              <dt className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                Material Specification
              </dt>
              <dd className="font-body text-[13px] text-on-surface mt-0.5">
                {project.materials}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => {
              onRequestSimilar(project.category);
              onClose();
            }}
            className="w-full min-h-[48px] bg-brushed-bronze text-on-brushed-bronze font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-on-bronze-subtle transition-colors cursor-pointer"
          >
            Request Similar {project.category} Quote
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 2026 Finish & Pricing Band Dossier Modal                                */
/* -------------------------------------------------------------------------- */
interface DossierModalProps {
  isOpen: boolean;
  initialCategory: CategoryLabel;
  onClose: () => void;
  onEnquireWhatsApp: (cat: CategoryLabel) => void;
}

export function DossierModal({
  isOpen,
  initialCategory,
  onClose,
  onEnquireWhatsApp,
}: DossierModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-surface-container border border-outline p-5 md:p-7 rounded-none max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline mb-5">
          <div>
            <p className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze">
              Atelier Kora · Specification Sheet
            </p>
            <h2
              id="dossier-modal-title"
              className="font-headline text-[26px] leading-[30px] font-medium text-on-surface mt-1"
            >
              2026 Finish Dossier &amp; Pricing Bands
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="w-11 h-11 inline-flex items-center justify-center border border-outline text-on-surface-muted hover:text-on-surface hover:border-brushed-bronze cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-outline">
          {MODULAR_SYSTEMS.map((sys) => {
            const isHighlighted = sys.label === initialCategory;
            return (
              <div
                key={sys.id}
                className={`py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  isHighlighted ? 'bg-surface-container-high px-3 -mx-3' : ''
                }`}
              >
                <div>
                  <p className="font-headline text-[19px] text-on-surface">
                    {sys.title}
                  </p>
                  <p className="font-body text-[12px] text-on-surface-muted">
                    {sys.specs.carcass} · {sys.specs.hardware}
                  </p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="font-label text-[13px] font-semibold text-brushed-bronze tabular-nums">
                    {sys.priceBand}
                  </p>
                  <p className="font-body text-[11px] text-on-surface-muted tabular-nums">
                    {sys.leadTime}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-outline flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquireWhatsApp(initialCategory);
            }}
            className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald font-label text-[12px] font-semibold uppercase tracking-wider hover:opacity-90 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Send {initialCategory} Dossier to WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Studio Feed Modal (Instagram Button)                                    */
/* -------------------------------------------------------------------------- */
interface StudioFeedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: RecentProject) => void;
}

export function StudioFeedModal({
  isOpen,
  onClose,
  onSelectProject,
}: StudioFeedModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="studio-feed-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-surface-container border border-outline p-5 md:p-6 rounded-none max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline mb-4">
          <div>
            <p className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze">
              {STUDIO_CONTACT.instagramHandle}
            </p>
            <h2
              id="studio-feed-title"
              className="font-headline text-[24px] leading-[28px] font-medium text-on-surface mt-1"
            >
              Installed Residences Archive
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close archive"
            className="w-11 h-11 inline-flex items-center justify-center border border-outline text-on-surface-muted hover:text-on-surface hover:border-brushed-bronze cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {RECENT_PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectProject(project);
              }}
              className="group text-left border border-outline hover:border-brushed-bronze transition-colors cursor-pointer"
            >
              <div className="aspect-square w-full overflow-hidden">
                <ArchitecturalImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="w-full h-full"
                />
              </div>
              <div className="p-2.5 bg-surface-container-low">
                <p className="font-label text-[10px] uppercase tracking-wider text-brushed-bronze truncate">
                  {project.location}
                </p>
                <p className="font-body text-[12px] text-on-surface truncate mt-0.5">
                  {project.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Collection Photo Gallery Modal (Multi-Photo Showcase per Collection)    */
/* -------------------------------------------------------------------------- */
interface CollectionGalleryModalProps {
  isOpen: boolean;
  initialCategoryId: CategoryId;
  initialPhotoIndex: number;
  onClose: () => void;
  onEnquireCategory: (cat: CategoryLabel) => void;
}

export function CollectionGalleryModal({
  isOpen,
  initialCategoryId,
  initialPhotoIndex,
  onClose,
  onEnquireCategory,
}: CollectionGalleryModalProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>(initialCategoryId);
  const [photoIdx, setPhotoIdx] = useState(initialPhotoIndex);

  useEffect(() => {
    if (isOpen) {
      setActiveCategoryId(initialCategoryId);
      setPhotoIdx(initialPhotoIndex);
    }
  }, [isOpen, initialCategoryId, initialPhotoIndex]);

  const currentSystem =
    MODULAR_SYSTEMS.find((s) => s.id === activeCategoryId) ?? MODULAR_SYSTEMS[0];
  const photos = currentSystem.gallery;
  const safeIdx = Math.min(photoIdx, photos.length - 1);
  const activePhoto = photos[safeIdx] ?? photos[0];

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setPhotoIdx((prev) => (prev + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, photos.length]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="collection-gallery-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-surface-container border border-outline rounded-none overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Top Modal Header + Collection Switcher */}
        <div className="px-4 md:px-6 pt-4 pb-3 border-b border-outline bg-surface-container-low shrink-0">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze tabular-nums">
                {currentSystem.label} Gallery · {photos.length} Installations
              </p>
              <h2
                id="collection-gallery-title"
                className="font-headline text-[24px] leading-[28px] md:text-[28px] md:leading-[32px] font-medium text-on-surface mt-0.5"
              >
                {currentSystem.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close collection gallery"
              className="w-11 h-11 inline-flex items-center justify-center border border-outline text-on-surface-muted hover:text-on-surface hover:border-brushed-bronze cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Switch collection gallery"
            className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-5 border-t border-outline pt-3"
          >
            {MODULAR_SYSTEMS.map((sys) => {
              const isSelected = sys.id === activeCategoryId;
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategoryId(sys.id);
                    setPhotoIdx(0);
                  }}
                  className={`py-2 px-1.5 sm:px-0 sm:pb-1.5 border sm:border-0 sm:border-b-2 font-label text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer text-center ${
                    isSelected
                      ? 'border-brushed-bronze bg-surface-container-high text-brushed-bronze sm:bg-transparent'
                      : 'border-outline bg-surface-container text-on-surface-muted hover:text-on-surface sm:border-transparent sm:bg-transparent'
                  }`}
                >
                  {sys.label} ({sys.gallery.length})
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Gallery Body */}
        <div className="overflow-y-auto flex-1">
          {/* Active Featured Photo Stage */}
          <div className="relative h-64 sm:h-80 md:h-[420px] w-full bg-matte-obsidian">
            <ArchitecturalImage
              src={activePhoto.imageUrl}
              alt={activePhoto.title}
              fallbackTitle={activePhoto.title}
              className="w-full h-full"
            />

            <button
              type="button"
              onClick={() =>
                setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)
              }
              aria-label="Previous gallery photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-matte-obsidian/55 hover:bg-matte-obsidian/85 text-on-surface border border-white/15 hover:border-brushed-bronze transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPhotoIdx((prev) => (prev + 1) % photos.length)}
              aria-label="Next gallery photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-matte-obsidian/55 hover:bg-matte-obsidian/85 text-on-surface border border-white/15 hover:border-brushed-bronze transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="absolute top-3 left-3 bg-matte-obsidian/75 border border-outline px-2.5 py-1 font-label text-[11px] text-on-surface tabular-nums">
              0{safeIdx + 1} / 0{photos.length}
            </span>
          </div>

          {/* Caption + Thumbnails + Action */}
          <div className="p-4 md:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-outline">
              <div>
                <h3 className="font-headline text-[22px] leading-[26px] text-on-surface">
                  {activePhoto.title}
                </h3>
                <p className="font-body text-[12px] text-brushed-bronze mt-0.5">
                  {activePhoto.location} ·{' '}
                  <span className="text-on-surface-muted">{activePhoto.specs}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnquireCategory(currentSystem.label);
                }}
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald px-4 py-2.5 min-h-[44px] font-label text-[11px] font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Enquire for {currentSystem.label}</span>
              </button>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {photos.map((photo, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    aria-label={`View ${photo.title}`}
                    className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-brushed-bronze ring-1 ring-brushed-bronze'
                        : 'border-outline opacity-70 hover:opacity-100 hover:border-outline-strong'
                    }`}
                  >
                    <ArchitecturalImage
                      src={photo.imageUrl}
                      alt={photo.title}
                      fallbackTitle={photo.title}
                      className="w-full h-full"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

