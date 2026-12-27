import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileText,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/profile';
import { attachDialogLightDismiss } from '../utils/dialog';

interface CommandPaletteProps {
  open: boolean;
  theme: 'cobalt' | 'obsidian';
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
  onOpenResume: () => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  code: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  theme,
  onClose,
  onNavigate,
  onOpenResume,
  onToggleTheme,
  onCopyEmail,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery('');
      setSelectedIndex(0);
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

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'JUMP TO SECTION',
      code: item.protocol,
      label: item.label,
      icon: <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />,
      run: () => {
        onClose();
        requestAnimationFrame(() => onNavigate(item.id));
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: 'act-resume',
        group: 'ACTIONS',
        code: 'CMD://RES',
        label: 'Open Dual-Format Resume Downloads',
        hint: 'PDF / DOCX',
        icon: <FileText className="w-3.5 h-3.5" aria-hidden="true" />,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-theme',
        group: 'ACTIONS',
        code: 'CMD://THM',
        label:
          theme === 'cobalt'
            ? 'Switch Theme → Obsidian Dark'
            : 'Switch Theme → Slate + Glacier Blue',
        icon:
          theme === 'cobalt' ? (
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          ),
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'ACTIONS',
        code: 'CMD://CPY',
        label: `Copy Email (${PROFILE.email})`,
        icon: <Copy className="w-3.5 h-3.5" aria-hidden="true" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'EXTERNAL PROFILES',
        code: 'EXT://GIT',
        label: 'Open GitHub (dixitkshitiz25oncloud)',
        icon: <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />,
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'EXTERNAL PROFILES',
        code: 'EXT://IN',
        label: 'Open LinkedIn Profile',
        icon: <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...quickActions, ...navActions];
  }, [theme, onClose, onNavigate, onOpenResume, onToggleTheme, onCopyEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="command-palette-title"
      className="fixed inset-0 m-auto w-[min(94vw,640px)] max-h-[82vh] bg-canvas text-ink border border-brand overflow-hidden"
    >
      <div className="flex flex-col max-h-[82vh]" onKeyDown={handleKeyDown}>
        <h1 id="command-palette-title" className="sr-only">
          Quick navigation and actions command palette
        </h1>

        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line-light bg-surface-tint">
          <Search className="w-4 h-4 text-ink shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section, command, or profile..."
            autoFocus
            className="flex-1 bg-transparent text-ink placeholder:text-ink-muted/70 font-mono text-sm focus:outline-none"
            aria-label="Filter commands"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center p-1 border border-line-light text-ink hover:bg-brand hover:text-brand-fg transition-colors"
            aria-label="Close command palette"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Action List */}
        <div className="overflow-y-auto divide-y divide-line-light flex-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-ink-muted">
              NO MATCHING COMMANDS FOR &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((action, idx) => {
              const selected = idx === selectedIndex;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.run}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    selected ? 'bg-brand text-brand-fg' : 'bg-canvas text-ink'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[10px] tracking-wider uppercase opacity-75 w-24 shrink-0 truncate">
                      {action.code}
                    </span>
                    <span className="text-sm font-medium truncate">{action.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {action.hint && (
                      <span className="font-mono text-[10px] uppercase opacity-75">
                        {action.hint}
                      </span>
                    )}
                    {action.icon}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-line-light bg-surface-tint font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          <span>↑↓ NAVIGATE • ↵ EXECUTE</span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </dialog>
  );
};
