import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Layers, ShieldCheck, Target, X } from 'lucide-react';
import type { CaseStudyItem } from '../data/profile';
import { attachDialogLightDismiss } from '../utils/dialog';
import { MediaLoop } from './MediaLoop';

interface CaseStudyDrawerProps {
  study: CaseStudyItem | null;
  onClose: () => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({ study, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (study && !dialog.open) {
      dialog.showModal();
    } else if (!study && dialog.open) {
      dialog.close();
    }
  }, [study]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    const detachLightDismiss = attachDialogLightDismiss(dialog);
    return () => {
      dialog.removeEventListener('close', handleClose);
      detachLightDismiss();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="case-study-drawer-title"
      className="fixed inset-y-0 right-0 left-auto m-0 h-screen max-h-screen w-[min(100vw,620px)] bg-canvas text-ink border-l border-brand overflow-y-auto"
    >
      {study && (
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 border-b border-line-dark bg-dark-panel text-dark-fg">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-widest text-dark-muted">
                CASE://{study.index} • {study.category}
              </p>
              <h1
                id="case-study-drawer-title"
                className="text-lg sm:text-xl font-bold tracking-tight truncate mt-0.5"
              >
                {study.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="inline-flex h-9 w-9 items-center justify-center border border-line-dark text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors shrink-0"
              aria-label="Close case study details"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Visual Schematic */}
          <MediaLoop
            variant={study.loopVariant}
            mediaClip={study.mediaClip}
            title={study.title}
          />

          {/* Body Content */}
          <div className="p-5 sm:p-7 space-y-6 flex-1">
            <div className="inline-block border border-line-light bg-surface-tint px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink">
              {study.badge}
            </div>

            {study.context && (
              <section className="space-y-2 border-t border-line-light pt-5">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                  <Target className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Context</span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ink/90">
                  {study.context}
                </p>
              </section>
            )}

            {study.architecturePattern && (
              <section className="space-y-2.5 border-t border-line-light pt-5">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Architecture Pattern</span>
                </h2>
                <ul className="space-y-2">
                  {study.architecturePattern.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="font-mono text-xs text-ink-muted mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="space-y-2.5 border-t border-line-light pt-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-line-light bg-surface-tint px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {study.challenges && (
              <section className="space-y-2.5 border-t border-line-light pt-5">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Engineering Challenges</span>
                </h2>
                <ul className="space-y-2">
                  {study.challenges.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="inline-block w-1.5 h-1.5 bg-brand mt-2 shrink-0" aria-hidden="true" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {study.outcome && (
              <section className="border border-brand bg-dark-panel text-dark-fg p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-dark-muted mb-1.5">
                  OUTCOME
                </p>
                <p className="text-sm sm:text-base leading-relaxed font-medium">
                  {study.outcome}
                </p>
              </section>
            )}

            {study.repoUrl && (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-brand bg-brand text-brand-fg hover:bg-brand-hover font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>OPEN REPOSITORY</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Drawer Footer */}
          <div className="border-t border-line-light px-5 py-4 flex items-center justify-between font-mono text-[11px] text-ink-muted uppercase tracking-wider bg-surface-tint">
            <span>ANONYMIZED CLIENT DELIVERY</span>
            <button
              type="button"
              onClick={onClose}
              className="underline hover:text-ink"
            >
              CLOSE [ESC]
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
