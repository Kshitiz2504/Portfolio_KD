import React from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/profile';

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-line-light bg-canvas"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-light">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:px-12 border-b border-line-light grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-8 space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-muted">
              6://FAQ
            </p>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-tight text-ink"
            >
              Diagnostic FAQ for Recruiters
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm sm:text-base text-ink-muted leading-relaxed">
            Direct answers on platform depth, reliability patterns, ownership scope, and logistics.
          </p>
        </div>

        {/* Hairline-Bordered Native Details Accordion */}
        <div className="editorial-accordion divide-y divide-line-light">
          {FAQ_ITEMS.map((item) => (
            <details key={item.id} className="group bg-canvas open:bg-surface-tint/60 transition-colors">
              <summary className="px-6 sm:px-10 lg:px-12 py-5 sm:py-6 flex items-start sm:items-center justify-between gap-4 hover:bg-surface-tint transition-colors select-none">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted shrink-0">
                    {item.code}
                  </span>
                  <span className="text-base sm:text-xl font-bold tracking-[-0.015em] text-ink leading-snug">
                    {item.question}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="accordion-plus shrink-0 inline-flex h-8 w-8 items-center justify-center border border-line-light text-ink group-open:bg-brand group-open:text-brand-fg group-open:border-brand transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </span>
              </summary>

              <div className="px-6 sm:px-10 lg:px-12 pb-6 sm:pb-7 sm:pl-[calc(2.5rem+3.2rem)] lg:pl-[calc(3rem+3.2rem)] max-w-4xl">
                <p className="text-sm sm:text-base leading-relaxed text-ink/90">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
