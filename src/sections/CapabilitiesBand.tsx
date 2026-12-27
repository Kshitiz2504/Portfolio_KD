import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CapabilitiesBandProps {
  onSelectCapability: (stageId: string) => void;
}

const CAPABILITIES = [
  {
    index: '01',
    title: 'Cloud Warehousing',
    detail: 'Microsoft Fabric Warehouse & Lakehouse (~160 tables)',
    stageId: 'serving',
  },
  {
    index: '02',
    title: 'Automated ETL/ELT',
    detail: 'Parameterized ADF, Fabric Pipelines & CI/CD',
    stageId: 'ingestion',
  },
  {
    index: '03',
    title: 'Snowflake Ingestion',
    detail: 'Stages, Snowpipe, Streams & Tasks',
    stageId: 'ingestion',
  },
  {
    index: '04',
    title: 'BI & Automation',
    detail: 'Power BI Semantic Models, RLS & ~40% Faster Reporting',
    stageId: 'serving',
  },
];

export const CapabilitiesBand: React.FC<CapabilitiesBandProps> = ({
  onSelectCapability,
}) => {
  return (
    <section
      aria-label="Core data engineering capabilities"
      className="relative border-b border-line-dark bg-dark-panel text-dark-fg overflow-hidden"
    >
      {/* Subtle inverted architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] border-x border-line-dark grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Numbered Capability Rows */}
        <div className="lg:col-span-8 p-6 sm:p-10 lg:p-12 lg:pr-14 border-b lg:border-b-0 lg:border-r border-line-dark">
          <p className="font-mono text-xs font-semibold tracking-wider uppercase text-dark-muted mb-6">
            CAPABILITIES // 01–04
          </p>

          <ul className="divide-y divide-line-dark border-b border-line-dark">
            {CAPABILITIES.map((cap) => (
              <li key={cap.index}>
                <button
                  type="button"
                  onClick={() => onSelectCapability(cap.stageId)}
                  className="group w-full py-5 sm:py-6 flex items-baseline justify-between gap-4 text-left hover:bg-dark-panel-alt/60 px-2 -mx-2 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-5 min-w-0">
                    <span className="font-mono text-sm sm:text-base text-dark-muted tabular-nums-strict shrink-0">
                      {cap.index}
                    </span>
                    <span className="text-lg sm:text-[22px] leading-snug tracking-[-0.015em]">
                      <strong className="font-bold text-dark-fg">{cap.title}</strong>
                      <span className="text-dark-muted mx-2">—</span>
                      <span className="font-normal text-dark-fg/90">{cap.detail}</span>
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-dark-muted group-hover:text-dark-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Editorial Micro-Note + Architectural Crosshairs + Geometric Star */}
        <div className="relative lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[240px]">
          {/* Decorative crosshair + ticks */}
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute left-3 top-28 font-mono text-xs text-dark-fg/45 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute left-3 bottom-12 font-mono text-xs text-dark-fg/45 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute right-12 bottom-28 font-mono text-xs text-dark-fg/45 select-none"
          >
            +
          </span>

          <div className="space-y-4">
            <span className="font-mono text-lg text-dark-muted block" aria-hidden="true">
              *
            </span>
            <div className="flex items-start gap-3">
              <span className="font-mono text-xs text-dark-muted mt-1 shrink-0">(1)</span>
              <p className="font-mono text-sm sm:text-[15px] leading-relaxed text-dark-fg/95 max-w-xs">
                A dashboard is only as trustworthy as the incremental load behind it.
              </p>
            </div>
          </div>

          {/* Crisp 4-point geometric diamond emblem matching visual direction */}
          <div className="flex justify-end pt-8" aria-hidden="true">
            <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 text-dark-fg opacity-45">
              <path
                d="M32 2 C34 22 42 30 62 32 C42 34 34 42 32 62 C30 42 22 34 2 32 C22 30 30 22 32 2 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
