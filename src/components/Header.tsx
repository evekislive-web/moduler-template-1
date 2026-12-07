interface HeaderProps {
  onBookVisit: () => void;
}

export function Header({ onBookVisit }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-matte-obsidian/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-brushed-bronze focus-visible:outline-offset-4"
          aria-label="Atelier Kora Home"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="1" y="1" width="22" height="22" stroke="#B89365" strokeWidth="1.5" />
            <path d="M7 1V23M7 12H17M17 1V12" stroke="#F3F0EF" strokeWidth="1.5" />
          </svg>
          <span className="font-label text-[13px] font-semibold uppercase tracking-widest text-on-surface">
            Atelier Kora
          </span>
        </a>

        {/* Zone 2: Concise Navigation Links (Desktop & Tablet) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-on-surface-muted"
        >
          <a
            href="#categories"
            className="hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-brushed-bronze"
          >
            Systems
          </a>
          <a
            href="#process"
            className="hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-brushed-bronze"
          >
            Process
          </a>
          <a
            href="#recent-work"
            className="hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-brushed-bronze"
          >
            Recent Work
          </a>
          <a
            href="#catalogue"
            className="hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-brushed-bronze"
          >
            Catalogue
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onBookVisit}
            className="inline-flex items-center justify-center bg-brushed-bronze text-on-brushed-bronze px-4 py-2 min-h-[40px] rounded-none font-label text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-on-bronze-subtle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-on-surface focus-visible:outline-offset-2"
          >
            Book Visit
          </button>
        </div>
      </div>
    </header>
  );
}
