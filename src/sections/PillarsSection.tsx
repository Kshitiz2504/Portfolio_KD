import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CORE_TECHNOLOGIES, PILLARS, US_DOMAINS } from '../data/profile';
import { CrosshairCard } from '../components/CrosshairCard';

export const PillarsSection: React.FC = () => {
  const [tickerPaused, setTickerPaused] = useState(false);

  const tickerContent = [
    ...US_DOMAINS.map((d) => ({ kind: 'DOMAIN', label: d })),
    ...CORE_TECHNOLOGIES.map((t) => ({ kind: 'STACK', label: t })),
  ];

  return (
    <section
      id="pillars"
      aria-labelledby="pillars-heading"
      className="border-b border-line-light bg-canvas bg-hairline-grid"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-light">
        {/* Section Header with Subtle Architectural Crosshair Marks */}
        <div className="relative p-6 sm:p-10 lg:px-12 lg:py-14 border-b border-line-light flex flex-col md:flex-row md:items-end justify-between gap-4">
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute left-[172px] top-9 font-mono text-sm text-ink-muted/60 select-none"
          >
            +
          </span>
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-muted">
              1://PILLARS
            </p>
            <h2
              id="pillars-heading"
              className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.035em] leading-[1.02] text-ink max-w-2xl"
            >
              Why Teams Trust My Data Engineering
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-muted max-w-sm leading-relaxed">
            Built around predictable schemas, replayable raw layers, and zero guesswork for downstream analysts.
          </p>
        </div>

        {/* 5 Coded Swiss-Editorial Horizontal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 bg-canvas">
          {PILLARS.map((pillar, idx) => (
            <CrosshairCard
              key={pillar.id}
              className={`p-6 sm:p-7 flex flex-col justify-between gap-5 border-line-light border-b lg:border-b-0 ${
                idx < PILLARS.length - 1 ? 'lg:border-r' : ''
              } ${idx % 2 === 0 ? 'md:border-r' : 'md:border-r-0 lg:border-r'} ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1 lg:border-r-0 border-b-0' : ''
              } ${idx === 3 ? 'md:border-b-0' : ''}`}
            >
              <div className="space-y-3">
                <span className="font-mono text-xs font-semibold tracking-wider uppercase opacity-80 block">
                  {pillar.code}
                </span>
                <h3 className="text-lg sm:text-[19px] font-bold tracking-[-0.02em] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-85">
                  {pillar.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-current/20">
                <span className="font-mono text-[10px] tracking-wider uppercase opacity-75">
                  {pillar.tag}
                </span>
              </div>
            </CrosshairCard>
          ))}
        </div>

        {/* Crisp Horizontal Ticker Bar (DOMAINS & PLATFORMS) */}
        <div className="border-t border-line-light bg-canvas">
          <div
            className="ticker-wrapper flex items-center overflow-hidden"
            data-paused={tickerPaused ? 'true' : 'false'}
          >
            <div className="shrink-0 flex items-center gap-2.5 px-4 sm:px-6 lg:px-10 py-3.5 border-r border-line-light bg-surface-tint">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink whitespace-nowrap">
                DOMAINS &amp; PLATFORMS
              </span>
              <button
                type="button"
                onClick={() => setTickerPaused((p) => !p)}
                className="inline-flex items-center justify-center p-1 border border-line-light bg-canvas text-ink hover:bg-brand hover:text-brand-fg transition-colors"
                aria-label={tickerPaused ? 'Play ticker' : 'Pause ticker'}
              >
                {tickerPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              </button>
            </div>

            <div className="overflow-hidden flex-1 py-3.5">
              <div className="ticker-track flex w-max items-center gap-7 px-6 font-mono text-xs uppercase tracking-wider text-ink">
                {[...tickerContent, ...tickerContent].map((item, idx) => (
                  <span
                    key={`${item.label}-${idx}`}
                    className="inline-flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <span className="font-semibold">{item.label}</span>
                    <span className="inline-block w-1.5 h-1.5 bg-accent-signal" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
