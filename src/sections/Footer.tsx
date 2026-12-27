import React from 'react';
import { ArrowUp, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/profile';
import { MonogramLogo } from '../components/MonogramLogo';

interface FooterProps {
  theme: 'cobalt' | 'obsidian';
  onToggleTheme: () => void;
  onNavigate: (id: SectionId) => void;
  onCopyEmail: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  theme,
  onToggleTheme,
  onNavigate,
  onCopyEmail,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-canvas text-ink">
      <div className="mx-auto max-w-[1440px] border-x border-line-light">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 border-b border-line-light">
          {/* Brand Column */}
          <div className="p-6 sm:p-8 border-line-light sm:border-r lg:border-r space-y-4">
            <MonogramLogo className="h-7 w-auto" />
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {PROFILE.headline}. Built with Swiss-editorial clarity, zero fluff, and honest production metrics.
            </p>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-line-light font-mono text-[10px] uppercase tracking-wider text-ink hover:bg-brand hover:text-brand-fg hover:border-brand transition-colors"
            >
              {theme === 'cobalt' ? (
                <>
                  <Moon className="w-3 h-3" aria-hidden="true" />
                  <span>THEME: SLATE + GLACIER</span>
                </>
              ) : (
                <>
                  <Sun className="w-3 h-3" aria-hidden="true" />
                  <span>THEME: OBSIDIAN DARK</span>
                </>
              )}
            </button>
          </div>

          {/* EXPLORE */}
          <div className="p-6 sm:p-8 border-line-light lg:border-r space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
              EXPLORE
            </p>
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="font-mono text-xs text-ink hover:underline underline-offset-4 transition-all"
                  >
                    {item.protocol} — {item.shortLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* DIRECT CONTACT */}
          <div className="p-6 sm:p-8 border-line-light sm:border-r sm:border-t lg:border-t-0 lg:border-r space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
              DIRECT CONTACT
            </p>
            <div className="space-y-2 text-xs font-mono">
              <button
                type="button"
                onClick={onCopyEmail}
                className="block text-left text-ink underline hover:opacity-75"
              >
                {PROFILE.email}
              </button>
              <p className="text-ink-muted tabular-nums-strict">{PROFILE.phone}</p>
              <p className="text-ink-muted pt-1">{PROFILE.location}</p>
            </div>
          </div>

          {/* PROFILES & BACK TO TOP */}
          <div className="p-6 sm:p-8 border-line-light sm:border-t lg:border-t-0 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                PROFILES
              </p>
              <ul className="space-y-2 font-mono text-xs">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:underline underline-offset-4"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:underline underline-offset-4"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-brand bg-canvas text-ink hover:bg-brand hover:text-brand-fg font-mono text-xs font-semibold uppercase tracking-wider transition-colors self-start"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Legal / Copyright Bar */}
        <div className="px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span>
            © {PROFILE.copyrightYear} {PROFILE.name.toUpperCase()}
          </span>
          <span>SLATE &amp; GLACIER BLUE // REACT • VITE • TYPESCRIPT</span>
        </div>
      </div>
    </footer>
  );
};
