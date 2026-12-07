import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PROCESS_STEPS } from '../data/atelierData';

export function ProcessSection() {
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  return (
    <section id="process" className="pt-10 md:pt-16">
      {/* Compact Horizontal Trust Strip */}
      <div className="bg-surface-container-low border-y border-outline px-4 md:px-8 py-3.5 text-center">
        <p className="font-label text-[11px] font-medium uppercase tracking-wider text-brushed-bronze tabular-nums">
          10+ Years Experience · 5+ Factory Units · 10-Yr Warranty
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-6 md:pt-10">
        <div className="mb-4 md:mb-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
          <h2 className="font-headline text-[28px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.01em] font-medium text-on-surface">
            Factory-Direct Process
          </h2>
          <p className="font-body text-[13px] text-on-surface-muted">
            Zero site carpentry · Precision CNC execution from survey to handover
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
          {PROCESS_STEPS.map((step) => {
            const isExpanded = expandedStep === step.stepNumber;
            return (
              <article
                key={step.stepNumber}
                className="bg-surface-container border border-outline p-4 md:p-6 rounded-none flex flex-col justify-between"
              >
                <div>
                  <header className="mb-2 flex items-baseline justify-between gap-2">
                    <h3 className="font-label text-[11px] font-semibold uppercase tracking-widest text-brushed-bronze tabular-nums">
                      {step.title}
                    </h3>
                    <span className="font-label text-[11px] font-medium text-on-surface-muted tabular-nums">
                      {step.timeframe}
                    </span>
                  </header>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-muted text-pretty">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-outline">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedStep(isExpanded ? null : step.stepNumber)
                    }
                    aria-expanded={isExpanded}
                    className="w-full min-h-[40px] flex items-center justify-between text-left font-label text-[11px] uppercase tracking-wider text-on-surface hover:text-brushed-bronze transition-colors duration-150 cursor-pointer"
                  >
                    <span>Deliverables</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-brushed-bronze" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-on-surface-muted" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <ul className="mt-2.5 space-y-1.5 font-body text-[12px] text-on-surface-muted">
                      {step.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-brushed-bronze">
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
