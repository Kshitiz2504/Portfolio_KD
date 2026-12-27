import React, { useEffect, useRef, useState } from 'react';
import { Download, FileText, Info, X } from 'lucide-react';
import { PROFILE, RESUME_EDITIONS, type ResumeEdition } from '../data/profile';
import { attachDialogLightDismiss } from '../utils/dialog';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

type AvailabilityMap = Record<string, { pdf: boolean | null; docx: boolean | null }>;

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [availability, setAvailability] = useState<AvailabilityMap>({});
  const [previewEdition, setPreviewEdition] = useState<ResumeEdition>(RESUME_EDITIONS[0]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  // Probe whether resume files have been placed in public/resume/
  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    const checkFile = async (path: string): Promise<boolean> => {
      try {
        const res = await fetch(path, { method: 'HEAD' });
        if (!res.ok) return false;
        const ct = res.headers.get('content-type') || '';
        // Vite dev/preview returns text/html for missing SPA fallback paths
        if (ct.includes('text/html')) return false;
        return true;
      } catch {
        return false;
      }
    };

    (async () => {
      const next: AvailabilityMap = {};
      for (const ed of RESUME_EDITIONS) {
        const [pdf, docx] = await Promise.all([checkFile(ed.pdfPath), checkFile(ed.docxPath)]);
        next[ed.id] = { pdf, docx };
      }
      if (!cancelled) setAvailability(next);
    })();

    return () => {
      cancelled = true;
    };
  }, [open]);

  const activeStatus = availability[previewEdition.id];
  const previewAvailable = activeStatus?.pdf === true;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 m-auto w-[min(95vw,920px)] max-h-[90vh] bg-canvas text-ink border border-brand overflow-y-auto"
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-line-light bg-dark-panel text-dark-fg">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-dark-muted">
              DOC://DUAL_FORMAT_RESUME
            </p>
            <h1 id="resume-modal-title" className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
              Download Resume — {PROFILE.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex h-9 w-9 items-center justify-center border border-line-dark text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors shrink-0"
            aria-label="Close resume modal"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dual Edition Cards Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line-light border-b border-line-light">
          {RESUME_EDITIONS.map((edition) => {
            const st = availability[edition.id];
            const isSelected = previewEdition.id === edition.id;
            return (
              <div
                key={edition.id}
                className={`p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors ${
                  isSelected ? 'bg-surface-tint' : 'bg-canvas'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs tracking-wider uppercase text-ink-muted">
                      {edition.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewEdition(edition)}
                      className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border transition-colors ${
                        isSelected
                          ? 'border-brand bg-brand text-brand-fg'
                          : 'border-line-light text-ink hover:border-brand'
                      }`}
                    >
                      {isSelected ? 'PREVIEWING' : 'SELECT PREVIEW'}
                    </button>
                  </div>
                  <h2 className="text-lg font-bold tracking-tight">{edition.title}</h2>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mt-0.5">
                    {edition.subtitle}
                  </p>
                  <p className="text-sm text-ink/90 mt-3 leading-relaxed">
                    {edition.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={edition.pdfPath}
                      download={edition.pdfFilename}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-brand bg-brand text-brand-fg hover:bg-brand-hover font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                    <a
                      href={edition.docxPath}
                      download={edition.docxFilename}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-brand bg-canvas text-ink hover:bg-brand hover:text-brand-fg font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>DOCX</span>
                    </a>
                  </div>
                  <p className="font-mono text-[10px] text-ink-muted break-all">
                    File: {edition.pdfFilename}
                    {st && st.pdf === false && ' (pending upload)'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Preview Area / Graceful Fallback */}
        <div className="p-5 sm:p-6 bg-canvas">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              LIVE PREVIEW — {previewEdition.title}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              {previewAvailable ? 'READY' : 'FALLBACK ACTIVE'}
            </span>
          </div>

          {previewAvailable ? (
            <iframe
              src={previewEdition.pdfPath}
              title={`${previewEdition.title} PDF Preview`}
              className="w-full h-[360px] border border-line-light bg-white"
            />
          ) : (
            <div className="border border-line-light bg-surface-tint p-5 sm:p-6 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2 text-sm">
                <p className="font-semibold">
                  Resume files have not been placed in <code className="font-mono text-xs">public/resume/</code> yet.
                </p>
                <p className="text-ink-muted leading-relaxed">
                  Drop the compiled PDF and DOCX editions into <code className="font-mono text-xs">public/resume/</code> with
                  the exact filenames shown above to enable instant downloads and inline PDF preview. In the meantime, you can reach{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline font-medium hover:opacity-80"
                  >
                    {PROFILE.email}
                  </a>{' '}
                  directly for an immediate copy.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};
