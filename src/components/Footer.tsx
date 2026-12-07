import { STUDIO_CONTACT } from '../data/atelierData';

export function Footer() {
  return (
    <footer className="border-t border-outline bg-surface-container-low pb-20 md:pb-10 pt-8 md:pt-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect x="1" y="1" width="22" height="22" stroke="#B89365" strokeWidth="1.5" />
              <path d="M7 1V23M7 12H17M17 1V12" stroke="#F3F0EF" strokeWidth="1.5" />
            </svg>
            <span className="font-label text-[12px] font-semibold uppercase tracking-widest text-on-surface">
              Atelier Kora
            </span>
          </div>
          <p className="font-body text-[12px] text-on-surface-muted">
            Bespoke Modular Kitchens &amp; Architectural Wardrobes · Mumbai · Bengaluru · Delhi NCR
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-body text-[12px] text-on-surface-muted">
          <a href="#categories" className="hover:text-brushed-bronze transition-colors">
            Modular Systems
          </a>
          <a href="#process" className="hover:text-brushed-bronze transition-colors">
            Factory Process
          </a>
          <a href="#recent-work" className="hover:text-brushed-bronze transition-colors">
            Recent Work
          </a>
          <a
            href={`mailto:${STUDIO_CONTACT.email}`}
            className="hover:text-brushed-bronze transition-colors"
          >
            {STUDIO_CONTACT.email}
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-6 pt-5 border-t border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-body text-[11px] text-on-surface-muted">
        <span>© 2026 Atelier Kora Joinery Pvt. Ltd. All rights reserved.</span>
        <span>IS:710 BWP Marine Ply · German CNC Precision</span>
      </div>
    </footer>
  );
}
