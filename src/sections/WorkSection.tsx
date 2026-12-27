import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  CASE_STUDIES,
  GITHUB_REPOS,
  PROFILE,
  type CaseStudyItem,
  type WorkCategory,
} from '../data/profile';
import { MediaLoop } from '../components/MediaLoop';
import { CrosshairCard } from '../components/CrosshairCard';

interface WorkSectionProps {
  onSelectStudy: (study: CaseStudyItem) => void;
}

const FILTER_CATEGORIES: WorkCategory[] = [
  'ALL',
  'FABRIC & WAREHOUSING',
  'ETL / SNOWFLAKE',
  'BI & AUTOMATION',
  'GITHUB',
];

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectStudy }) => {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('ALL');

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'ALL') return CASE_STUDIES;
    return CASE_STUDIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-line-light bg-canvas"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-light">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:px-12 border-b border-line-light flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-muted">
              3://WORK
            </p>
            <h2
              id="work-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-tight text-ink"
            >
              Selected Architectures &amp; Code
            </h2>
          </div>

          {/* Filter Bar */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter architectures by category"
          >
            {FILTER_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-brand text-brand-fg border-brand font-semibold'
                      : 'bg-canvas text-ink border-line-light hover:border-brand'
                  }`}
                  aria-pressed={active}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-b border-line-light">
          {filteredStudies.map((study, idx) => {
            const isGithub = Boolean(study.repoUrl && !study.context);
            return (
              <CrosshairCard
                key={study.id}
                invertOnHover={false}
                showCoords
                className={`flex flex-col border-line-light ${
                  idx % 2 === 0 && filteredStudies.length > 1 ? 'md:border-r' : ''
                } ${idx >= 2 ? 'md:border-t' : ''} hover:bg-surface-tint/60`}
              >
                <MediaLoop
                  variant={study.loopVariant}
                  mediaClip={study.mediaClip}
                  title={study.title}
                />

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        WORK://{study.index} • {study.category}
                      </span>
                    </div>

                    <p className="inline-block border border-line-light bg-surface-tint px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                      {study.badge}
                    </p>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-snug text-ink">
                      {study.title}
                    </h3>

                    <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                      {study.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {study.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] uppercase tracking-wider border border-line-light px-2 py-0.5 text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-line-light">
                      {isGithub ? (
                        <a
                          href={study.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink hover:text-brand-hover transition-colors"
                        >
                          <span>{study.ctaLabel}</span>
                          <ExternalLink
                            className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectStudy(study)}
                          className="group/link inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink hover:text-brand-hover transition-colors"
                        >
                          <span>{study.ctaLabel}</span>
                          <span className="inline-flex items-center transition-transform duration-150 group-hover/link:translate-x-1">
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            <ArrowRight className="w-3.5 h-3.5 -ml-2 opacity-60" aria-hidden="true" />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </CrosshairCard>
            );
          })}
        </div>

        {/* Editable GitHub Repository Directory Strip */}
        <div className="p-6 sm:px-10 lg:px-12 py-6 bg-surface-tint flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
              OPEN REPOS // GITHUB_REPOS
            </p>
            {GITHUB_REPOS.map((repo) => (
              <p key={repo.id} className="text-sm text-ink-muted">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-ink underline hover:opacity-80"
                >
                  {repo.name}
                </a>{' '}
                — {repo.description}
              </p>
            ))}
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-brand bg-canvas text-ink hover:bg-brand hover:text-brand-fg font-mono text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 self-start lg:self-center"
          >
            <span>VISIT GITHUB</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
