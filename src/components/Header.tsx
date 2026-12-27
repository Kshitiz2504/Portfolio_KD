import React from 'react';
import { Command, Menu, Moon, Sun } from 'lucide-react';
import { MonogramLogo } from './MonogramLogo';
import type { SectionId } from '../data/profile';

interface HeaderProps {
  activeProtocol: string;
  activeSectionIndex: string;
  scrollProgress: number;
  theme: 'cobalt' | 'obsidian';
  onToggleTheme: () => void;
  onNavigate: (id: SectionId) => void;
  onOpenMenu: () => void;
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

const INLINE_LINKS: { id: SectionId; label: string }[] = [
  { id: 'architecture', label: 'ARCHITECTURE' },
  { id: 'work', label: 'WORK' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'faq', label: 'FAQ' },
];

export const Header: React.FC<HeaderProps> = ({
  activeProtocol,
  activeSectionIndex,
  scrollProgress,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenMenu,
  onOpenPalette,
  onOpenResume,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-dark-panel text-dark-fg border-b border-line-dark">
      {/* Sharp 3px Top Protocol Scroll-Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-dark-panel-alt overflow-hidden"
      >
        <div
          className="h-full origin-left will-change-transform"
          style={{
            backgroundColor: 'var(--accent-signal-dark)',
            transform: `scaleX(${Math.max(0.02, Math.min(1, scrollProgress))})`,
          }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10 gap-3">
        {/* Left: Monogram + Index + Vertical Hairline + Inline Nav */}
        <div className="flex items-center gap-4 lg:gap-6 min-w-0">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            className="inline-flex items-end gap-1.5 shrink-0 pr-4 border-r border-line-dark h-10 self-center focus-visible:outline-2 focus-visible:outline-dark-fg"
            aria-label="Kshitiz Dixit — Back to top"
          >
            <MonogramLogo inverted className="h-6 sm:h-7 w-auto" />
            <span className="font-mono text-[10px] leading-none text-dark-muted tabular-nums-strict mb-0.5">
              {activeSectionIndex}
            </span>
          </a>

          {/* Desktop Inline Links (inspired by reference header) */}
          <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-6">
            {INLINE_LINKS.map((link) => {
              const isCurrent = activeProtocol.toLowerCase().includes(link.id);
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`font-mono text-[11px] font-semibold tracking-wider uppercase transition-opacity whitespace-nowrap ${
                    isCurrent
                      ? 'text-dark-fg underline underline-offset-8 decoration-2'
                      : 'text-dark-fg/85 hover:text-dark-fg hover:underline underline-offset-8'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Boxed MENU Trigger positioned neatly beside links on desktop, right side on mobile */}
          <button
            type="button"
            onClick={onOpenMenu}
            className="hidden lg:inline-flex h-8 px-3.5 items-center gap-1.5 border border-dark-fg/75 text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors font-mono text-[11px] font-semibold uppercase tracking-wider"
            aria-haspopup="dialog"
          >
            <span>MENU</span>
          </button>

          {/* Live protocol indicator on tablet */}
          <span
            className="hidden sm:inline-flex lg:hidden items-center gap-2 font-mono text-[11px] tracking-wider uppercase text-dark-muted tabular-nums-strict truncate"
            aria-live="polite"
          >
            <span className="inline-block w-1.5 h-1.5 bg-dark-fg" aria-hidden="true" />
            <span>{activeProtocol}</span>
          </span>
        </div>

        {/* Right: Utility Controls + High-Contrast DOWNLOAD RESUME CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center border border-line-dark text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors"
            aria-label={
              theme === 'cobalt'
                ? 'Switch to Obsidian Dark theme'
                : 'Switch to Slate & Glacier Blue theme'
            }
            title={
              theme === 'cobalt'
                ? 'Switch to Obsidian Dark'
                : 'Switch to White / #273338 + Glacier'
            }
          >
            {theme === 'cobalt' ? (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Command Palette Hint */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden md:inline-flex h-9 px-2.5 items-center gap-1 border border-line-dark text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors font-mono text-[11px] uppercase tracking-wider"
            aria-label="Open command palette"
            title="Command Palette (Cmd/Ctrl + K)"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          {/* High-contrast Solid Cream / Cyan Resume Button */}
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex h-9 px-4 items-center justify-center border border-dark-fg bg-dark-fg text-dark-panel hover:opacity-90 transition-opacity font-mono text-[11px] font-bold uppercase tracking-wider whitespace-nowrap"
          >
            DOWNLOAD RESUME
          </button>

          {/* Mobile / Tablet MENU Trigger */}
          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex lg:hidden h-9 px-3 items-center gap-1.5 border border-dark-fg/80 text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors font-mono text-[11px] font-semibold uppercase tracking-wider"
            aria-haspopup="dialog"
          >
            <Menu className="w-3.5 h-3.5" aria-hidden="true" />
            <span>MENU</span>
          </button>
        </div>
      </div>
    </header>
  );
};
