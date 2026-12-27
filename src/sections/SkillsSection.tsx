import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS, type SkillTier } from '../data/profile';

type TierFilter = 'ALL' | SkillTier;

interface SkillsSectionProps {
  activeSkill: string | null;
  onSelectSkill: (skillName: string | null, firstStageId?: string | null) => void;
  onJumpToExperience: () => void;
  onJumpToArchitecture: () => void;
}

const TIER_FILTERS: TierFilter[] = ['ALL', 'PRIMARY', 'ENGINEERING', 'EXPOSURE'];

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  activeSkill,
  onSelectSkill,
  onJumpToExperience,
  onJumpToArchitecture,
}) => {
  const [filter, setFilter] = useState<TierFilter>('ALL');

  const filteredGroups = useMemo(() => {
    if (filter === 'ALL') return SKILL_GROUPS;
    return SKILL_GROUPS.map((group) => ({
      ...group,
      skills: group.skills.filter((s) => s.tier === filter),
    })).filter((g) => g.skills.length > 0);
  }, [filter]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-line-light bg-canvas"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-light">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:px-12 border-b border-line-light flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-muted">
              5://SKILLS
            </p>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-tight text-ink"
            >
              Honest Tiered Stack Matrix
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-xl leading-relaxed">
              Click any skill to highlight matching timeline bullets in Experience and the linked pipeline stage in Architecture.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter skills by tier"
          >
            {TIER_FILTERS.map((t) => {
              const active = filter === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter(t)}
                  className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-brand text-brand-fg border-brand font-semibold'
                      : 'bg-canvas text-ink border-line-light hover:border-brand'
                  }`}
                  aria-pressed={active}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Selection Status Bar */}
        {activeSkill && (
          <div className="px-6 sm:px-10 lg:px-12 py-3.5 border-b border-line-light bg-brand text-brand-fg flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-wider">
              SELECTED SKILL: <strong>{activeSkill}</strong> — linked across Experience &amp; Architecture
            </span>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
              <button
                type="button"
                onClick={onJumpToArchitecture}
                className="inline-flex items-center gap-1 underline hover:opacity-80"
              >
                <span>View Stage</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onJumpToExperience}
                className="inline-flex items-center gap-1 underline hover:opacity-80"
              >
                <span>View Bullets</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSkill(null, null)}
                className="border border-brand-fg/60 px-2 py-0.5 hover:bg-brand-fg hover:text-brand transition-colors"
              >
                CLEAR
              </button>
            </div>
          </div>
        )}

        {/* Matrix Grid */}
        <div className="divide-y divide-line-light">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className={`grid grid-cols-1 lg:grid-cols-12 ${
                group.tier === 'EXPOSURE' ? 'bg-surface-tint/65' : 'bg-canvas'
              }`}
            >
              {/* Left Category Metadata */}
              <div className="lg:col-span-4 p-6 sm:p-8 lg:px-12 border-b lg:border-b-0 lg:border-r border-line-light space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {group.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                      group.tier === 'EXPOSURE'
                        ? 'border-line-light text-ink-muted'
                        : 'border-brand text-ink'
                    }`}
                  >
                    {group.tier}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-ink">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {group.subtitle}
                </p>
              </div>

              {/* Right Interactive Skill Chips */}
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-wrap content-center gap-2.5">
                {group.skills.map((skill) => {
                  const isSelected = activeSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() =>
                        onSelectSkill(
                          isSelected ? null : skill.name,
                          isSelected ? null : skill.usedInStages[0] || null
                        )
                      }
                      aria-pressed={isSelected}
                      className={`px-3.5 py-2 border font-mono text-xs transition-colors duration-150 ${
                        isSelected
                          ? 'bg-brand text-brand-fg border-brand font-semibold'
                          : skill.tier === 'EXPOSURE'
                            ? 'bg-canvas text-ink-muted border-dashed border-line-light hover:border-brand hover:text-ink'
                            : 'bg-canvas text-ink border-line-light hover:bg-brand hover:text-brand-fg hover:border-brand'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
