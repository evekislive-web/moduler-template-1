import { useState } from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-surface-container-low border border-outline text-on-surface-muted p-6 overflow-hidden ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <rect x="4" y="4" width="40" height="40" stroke="#B89365" strokeWidth="1.25" />
          <path d="M16 4V44M16 24H36M36 4V24" stroke="#F3F0EF" strokeWidth="1.25" />
          <path d="M26 24V44" stroke="#4F453B" strokeWidth="1.25" />
        </svg>
        <span className="font-headline text-lg text-on-surface text-center">
          {fallbackTitle || alt}
        </span>
        <span className="font-label text-[11px] uppercase tracking-widest text-brushed-bronze mt-1">
          Atelier Kora Archive
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-container-low ${className}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-surface-container animate-pulse"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
