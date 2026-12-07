import { useEffect, useState } from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/atelierData';

interface MobileBottomBarProps {
  onOpenWhatsApp: () => void;
}

export function MobileBottomBar({ onOpenWhatsApp }: MobileBottomBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      const categoriesEl = document.getElementById('categories');
      if (!categoriesEl) {
        setIsVisible(window.scrollY > 360);
        return;
      }
      const rect = categoriesEl.getBoundingClientRect();
      // Reveal once the user enters the Modular Systems section
      setIsVisible(rect.top <= window.innerHeight * 0.72);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <nav
      aria-label="Direct contact bar"
      aria-hidden={!isVisible}
      className={`fixed bottom-4 left-3 right-3 md:left-auto md:right-6 md:bottom-6 md:w-auto z-40 bg-surface-container/95 backdrop-blur-md border border-outline-strong shadow-2xl grid grid-cols-2 md:flex transition-all duration-200 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <a
        href={STUDIO_CONTACT.phoneHref}
        tabIndex={isVisible ? 0 : -1}
        className="inline-flex items-center justify-center gap-2 bg-surface-container-high text-on-surface h-12 md:h-11 md:px-5 border-r border-outline font-label text-[12px] font-semibold uppercase tracking-wider hover:text-brushed-bronze transition-colors duration-150 whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>

      <button
        type="button"
        tabIndex={isVisible ? 0 : -1}
        onClick={onOpenWhatsApp}
        className="inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald h-12 md:h-11 md:px-5 font-label text-[12px] font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity duration-150 cursor-pointer whitespace-nowrap"
      >
        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </button>
    </nav>
  );
}
