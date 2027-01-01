import React, { useRef } from 'react';
import { Award, ExternalLink, FileText, GraduationCap } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  CERTIFICATIONS,
  DELIVERY_STEPS,
  EDUCATION,
  EXPERIENCE_HISTORY,
} from '../data/profile';

interface ExperienceSectionProps {
  activeSkill?: string | null;
  onClearSkill?: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  activeSkill,
  onClearSkill,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-line-dark bg-dark-panel text-dark-fg"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-dark">
        {/* Clean 3-Step Delivery Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line-dark border-b border-line-dark bg-dark-panel-alt">
          {DELIVERY_STEPS.map((step) => (
            <div key={step.step} className="p-5 sm:p-6 lg:px-8 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-dark-muted">
                DELIVERY://{step.step}
              </p>
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-dark-fg">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-dark-muted leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:px-12 border-b border-line-dark flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-dark-muted">
              4://EXPERIENCE
            </p>
            <h2
              id="experience-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-tight text-dark-fg"
            >
              Experience &amp; Education
            </h2>
          </div>

          {activeSkill && (
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-2 self-start md:self-auto px-3 py-1.5 border border-dark-fg bg-dark-fg text-dark-panel font-mono text-[11px] font-semibold uppercase tracking-wider"
            >
              <span>HIGHLIGHTING: {activeSkill}</span>
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>

        {/* Scroll-Drawn Hairline Vertical Timeline */}
        <div ref={timelineRef} className="relative p-6 sm:p-10 lg:p-12">
          <div className="relative pl-6 sm:pl-10 space-y-12">
            {/* Background hairline track */}
            <div
              aria-hidden="true"
              className="absolute left-[5px] sm:left-[9px] top-2 bottom-2 w-px bg-line-dark"
            />
            {/* Animated scroll-drawn active line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY, transformOrigin: 'top' }}
              className="absolute left-[4px] sm:left-[8px] top-2 bottom-2 w-[3px] bg-dark-fg"
            />

            {EXPERIENCE_HISTORY.map((company) => (
              <article
                key={company.id}
                className="relative border border-line-dark bg-dark-panel-alt/65 p-5 sm:p-8 space-y-6"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[41px] top-8 h-3 w-3 border-2 border-dark-fg bg-dark-panel"
                />

                {/* Company Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-line-dark pb-5">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-dark-fg">
                        {company.company}
                      </h3>
                      {company.badge && (
                        <span className="border border-dark-fg bg-dark-fg text-dark-panel px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                          {company.badge}
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-xs text-dark-muted uppercase tracking-wider">
                      {company.location}
                    </p>
                  </div>

                  <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase text-dark-fg border border-line-dark px-3 py-1 self-start whitespace-nowrap tabular-nums-strict">
                    {company.overallPeriod}
                  </span>
                </div>

                {/* Role Progression Ladder */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {company.roles.map((role) => (
                    <div
                      key={`${company.id}-${role.title}`}
                      className={`border p-3 ${
                        role.isCurrent
                          ? 'border-dark-fg bg-dark-fg text-dark-panel'
                          : 'border-line-dark text-dark-fg'
                      }`}
                    >
                      <p className="text-sm font-bold leading-snug">{role.title}</p>
                      <p
                        className={`font-mono text-[10px] uppercase tracking-wider mt-1 tabular-nums-strict ${
                          role.isCurrent ? 'opacity-80' : 'text-dark-muted'
                        }`}
                      >
                        {role.period}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Verified Impact Bullets */}
                <ul className="space-y-3 pt-1">
                  {company.bullets.map((bullet) => {
                    const isHighlighted =
                      Boolean(activeSkill) &&
                      bullet.skills.some((s) => s === activeSkill);
                    return (
                      <li
                        key={bullet.id}
                        className={`flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed p-2.5 -mx-2.5 transition-colors border ${
                          isHighlighted
                            ? 'border-dark-fg bg-dark-fg text-dark-panel font-medium'
                            : 'border-transparent text-dark-fg/95'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-block w-1.5 h-1.5 mt-2 shrink-0 ${
                            isHighlighted ? 'bg-dark-panel' : 'bg-dark-fg'
                          }`}
                        />
                        <span>{bullet.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Education & Conditional Certifications */}
        <div className="border-t border-line-dark grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-line-dark">
          <div
            className={`p-6 sm:p-10 lg:px-12 space-y-4 ${
              CERTIFICATIONS.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
            }`}
          >
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-dark-muted">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>EDU://ACADEMIC_BACKGROUND</span>
            </div>

            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-line-dark bg-dark-panel-alt p-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-dark-fg">
                    {edu.degree} ({edu.year})
                  </h3>
                  <p className="text-sm text-dark-muted">{edu.institution}</p>
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider border border-line-dark px-3 py-1.5 text-dark-fg shrink-0 self-start sm:self-center tabular-nums-strict">
                  {edu.metric}
                </span>
              </div>
            ))}
          </div>

          {/* Conditional Certifications Block: Renders ONLY when CERTIFICATIONS array is non-empty */}
          {CERTIFICATIONS.length > 0 && (
            <div className="lg:col-span-5 p-6 sm:p-10 lg:px-12 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-dark-muted">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>CERT://VERIFIED</span>
              </div>
              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="border border-line-dark bg-dark-panel-alt p-4 space-y-2.5"
                  >
                    <div className="space-y-1">
                      <p className="font-bold text-sm sm:text-[15px] text-dark-fg leading-snug">
                        {cert.title}
                      </p>
                      <p className="font-mono text-[11px] text-dark-muted">
                        {cert.issuer} • Issued {cert.date}
                        {cert.expires ? ` • Expires ${cert.expires}` : ''}
                      </p>
                    </div>

                    {(cert.credentialId || cert.certificationNumber) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-dark-muted tabular-nums-strict">
                        {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                        {cert.certificationNumber && (
                          <span>Cert #: {cert.certificationNumber}</span>
                        )}
                      </div>
                    )}

                    {(cert.credentialUrl || cert.certificatePath) && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-dark-fg px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors"
                          >
                            <span>VERIFY CREDENTIAL</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                        {cert.certificatePath && (
                          <a
                            href={cert.certificatePath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-line-dark px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-dark-muted hover:border-dark-fg hover:text-dark-fg transition-colors"
                          >
                            <FileText className="w-3 h-3" aria-hidden="true" />
                            <span>VIEW PDF</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
