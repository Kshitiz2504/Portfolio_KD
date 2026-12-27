import React, { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { HERO_NODES, KPI_METRICS, PROFILE } from '../data/profile';
import { PixelWaveCanvas } from '../components/PixelWaveCanvas';
import { CountUp } from '../components/CountUp';

interface HeroSectionProps {
  theme: 'cobalt' | 'obsidian';
  onExploreArchitecture: () => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  onExploreArchitecture,
  onOpenResume,
}) => {
  const [activeNodeId, setActiveNodeId] = useState<string>('medallion');
  const activeNode = HERO_NODES.find((n) => n.id === activeNodeId) || HERO_NODES[0];

  return (
    <section
      id="hero"
      aria-label="Introduction and key metrics"
      className="pt-16 border-b border-line-light bg-canvas bg-hairline-grid"
    >
      {/* Split Hero Canvas */}
      <div className="mx-auto max-w-[1440px] border-x border-line-light grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-line-light bg-canvas">
          <div className="space-y-6">
            {/* Protocol + Availability Status */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-muted">
                0://HERO
              </span>
              <span className="inline-flex items-center gap-2 border border-line-light bg-surface-tint px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-ink">
                <span className="inline-block w-2 h-2 bg-accent-signal" aria-hidden="true" />
                <span>{PROFILE.statusText}</span>
              </span>
            </div>

            {/* Name & Role */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <p className="font-mono text-xs sm:text-sm tracking-wide uppercase text-ink-muted">
                {PROFILE.headline}
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-ink">
                {PROFILE.name}
              </h1>
              <p className="text-xl sm:text-2xl xl:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-ink pt-1 max-w-xl">
                {PROFILE.heroPitch}
              </p>
            </motion.div>

            {/* Supporting Line */}
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-xl">
              {PROFILE.heroSupporting}
            </p>
          </div>

          {/* Primary / Secondary CTAs + Location */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreArchitecture}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 border border-brand bg-brand text-brand-fg hover:bg-brand-hover hover:border-brand-hover font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>EXPLORE ARCHITECTURE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 border border-brand bg-canvas text-ink hover:bg-brand hover:text-brand-fg font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>VIEW RESUME</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted border-t border-line-light pt-4">
              <span>LOC: {PROFILE.location}</span>
              <span>FOCUS: FABRIC • SQL • SNOWFLAKE</span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Pixel Wave & Clickable Stage Nodes */}
        <div className="lg:col-span-6 flex flex-col min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] bg-canvas">
          <div className="relative flex-1 min-h-[260px] sm:min-h-[340px]">
            <PixelWaveCanvas
              theme={theme}
              variant="hero"
              nodes={HERO_NODES}
              activeNodeId={activeNodeId}
              onSelectNode={setActiveNodeId}
              showControls
            />
          </div>

          {/* Active Node Inspector Bar */}
          <div className="border-t border-line-light bg-dark-panel text-dark-fg p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-dark-muted">
                <span>NODE://{activeNode.code}</span>
                <span>•</span>
                <span className="text-dark-fg font-semibold">{activeNode.label}</span>
              </div>
              <p className="text-xs sm:text-sm text-dark-fg mt-1 leading-snug">
                {activeNode.detail}
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider border border-line-dark px-2.5 py-1 text-dark-muted shrink-0 whitespace-nowrap">
              {activeNode.stack.split(' • ')[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 4-Cell Hairline-Bordered KPI Strip */}
      <div className="border-t border-line-light bg-canvas">
        <div className="mx-auto max-w-[1440px] border-x border-line-light grid grid-cols-2 lg:grid-cols-4">
          {KPI_METRICS.map((kpi, idx) => (
            <div
              key={kpi.id}
              className={`p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-2 hover:bg-surface-tint transition-colors border-line-light ${
                idx % 2 === 0 ? 'border-r' : 'lg:border-r'
              } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
                idx === KPI_METRICS.length - 1 ? 'lg:border-r-0' : ''
              }`}
            >
              <span className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-none text-ink">
                <CountUp
                  target={kpi.targetNumber}
                  prefix={kpi.prefix}
                  suffix={kpi.suffix}
                />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-ink">
                  {kpi.label}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{kpi.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
