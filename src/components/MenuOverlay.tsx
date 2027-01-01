import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, FileText, Mail, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/profile';
import { MonogramLogo } from './MonogramLogo';
import { PixelWaveCanvas } from './PixelWaveCanvas';

interface MenuOverlayProps {
  open: boolean;
  theme: 'cobalt' | 'obsidian';
  activeSection: SectionId;
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  open,
  theme,
  activeSection,
  onClose,
  onNavigate,
  onOpenResume,
  onCopyEmail,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const handleLinkClick = (id: SectionId) => {
    onClose();
    // Slight defer lets dialog exit before smooth scrolling
    requestAnimationFrame(() => onNavigate(id));
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="menu-overlay-title"
      className="fixed inset-0 m-0 h-screen w-screen max-w-none max-h-none bg-dark-panel text-dark-fg overflow-y-auto"
    >
      {/* Subtle Background Pixel Wave */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-70" aria-hidden="true">
        <PixelWaveCanvas theme={theme} variant="overlay" showControls={false} />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col justify-between">
        {/* Overlay Header */}
        <div className="border-b border-line-dark">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-4">
              <MonogramLogo inverted className="h-6 sm:h-7 w-auto" />
              <span className="font-mono text-xs tracking-wider uppercase text-dark-muted">
                <span id="menu-overlay-title">INDEX://NAVIGATION</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="inline-flex h-9 px-3.5 items-center gap-2 border border-line-dark bg-dark-panel text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors font-mono text-[11px] font-semibold uppercase tracking-wider"
              aria-label="Close navigation menu"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CLOSE</span>
            </button>
          </div>
        </div>

        {/* Oversized Numbered Navigation Links */}
        <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-10 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <nav aria-label="Full navigation" className="lg:col-span-8">
            <ul className="divide-y divide-line-dark border-y border-line-dark">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      className={`group w-full flex items-baseline justify-between gap-4 py-4 sm:py-5 px-2 text-left transition-colors duration-150 ${
                        isActive
                          ? 'bg-dark-fg text-dark-panel'
                          : 'hover:bg-dark-fg hover:text-dark-panel'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                        <span className="font-mono text-xs sm:text-sm tracking-wider uppercase opacity-80">
                          {item.protocol}
                        </span>
                        <span className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Direct Channels & Resume Sidebar */}
          <aside className="lg:col-span-4 border border-line-dark bg-dark-panel-alt/90 p-6 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-dark-muted mb-2">
                ENGINEER PROFILE
              </p>
              <p className="text-xl font-bold tracking-tight">{PROFILE.name}</p>
              <p className="font-mono text-xs text-dark-muted mt-1">{PROFILE.headline}</p>
              <p className="text-sm text-dark-muted mt-3">{PROFILE.location}</p>
            </div>

            <div className="border-t border-line-dark pt-5 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-dark-muted mb-2">
                DIRECT LINKS
              </p>
              <button
                type="button"
                onClick={onCopyEmail}
                className="w-full flex items-center justify-between border border-line-dark px-3.5 py-2.5 font-mono text-xs hover:bg-dark-fg hover:text-dark-panel transition-colors"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </span>
                <span className="text-[10px] opacity-80 shrink-0 ml-2">COPY</span>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between border border-line-dark px-3.5 py-2.5 font-mono text-xs hover:bg-dark-fg hover:text-dark-panel transition-colors"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between border border-line-dark px-3.5 py-2.5 font-mono text-xs hover:bg-dark-fg hover:text-dark-panel transition-colors"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                className="w-full flex items-center justify-between border border-dark-fg bg-dark-fg text-dark-panel px-3.5 py-2.5 font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>RESUME &amp; COVER LETTER</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>

        {/* Footer bar inside overlay */}
        <div className="border-t border-line-dark">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-dark-muted">
            <span>STATUS: {PROFILE.statusText}</span>
            <span>PRESS ESC TO DISMISS</span>
          </div>
        </div>
      </div>
    </dialog>
  );
};
