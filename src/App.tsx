import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  NAV_ITEMS,
  PROFILE,
  type CaseStudyItem,
  type SectionId,
} from './data/profile';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { Toast } from './components/Toast';
import { HeroSection } from './sections/HeroSection';

// Lazy-load below-the-fold sections to keep initial bundle lean and fast
const PillarsSection = lazy(() =>
  import('./sections/PillarsSection').then((m) => ({ default: m.PillarsSection }))
);
const CapabilitiesBand = lazy(() =>
  import('./sections/CapabilitiesBand').then((m) => ({ default: m.CapabilitiesBand }))
);
const ArchitectureSection = lazy(() =>
  import('./sections/ArchitectureSection').then((m) => ({
    default: m.ArchitectureSection,
  }))
);
const PrincipleDivider = lazy(() =>
  import('./sections/PrincipleDivider').then((m) => ({
    default: m.PrincipleDivider,
  }))
);
const WorkSection = lazy(() =>
  import('./sections/WorkSection').then((m) => ({ default: m.WorkSection }))
);
const ExperienceSection = lazy(() =>
  import('./sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  }))
);
const SkillsSection = lazy(() =>
  import('./sections/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const FaqSection = lazy(() =>
  import('./sections/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactSection = lazy(() =>
  import('./sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./sections/Footer').then((m) => ({ default: m.Footer }))
);

type ThemeMode = 'cobalt' | 'obsidian';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    return document.documentElement.dataset.theme === 'obsidian' ? 'obsidian' : 'cobalt';
  }
  return 'cobalt';
}

const SectionFallback: React.FC = () => (
  <div className="min-h-[180px] border-b border-line-light bg-canvas flex items-center justify-center font-mono text-xs uppercase tracking-wider text-ink-muted">
    LOADING://MODULE...
  </div>
);

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);

  // Cross-section interactive skill linking
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [highlightedStageId, setHighlightedStageId] = useState<string | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Apply theme to DOM, meta tags, and localStorage
  const applyTheme = useCallback((next: ThemeMode, persist = true) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute('content', next === 'obsidian' ? 'dark' : 'light');
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', next === 'obsidian' ? '#06090F' : '#273338');
    }
    if (persist) {
      try {
        localStorage.setItem('kd-portfolio-theme', next);
      } catch {
        // Storage blocked — ignore cleanly
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = theme === 'cobalt' ? 'obsidian' : 'cobalt';
    applyTheme(next, true);
    showToast(next === 'obsidian' ? 'THEME: OBSIDIAN DARK' : 'THEME: SLATE + GLACIER BLUE');
  }, [theme, applyTheme, showToast]);

  // Sync theme changes across browser tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'kd-portfolio-theme') {
        const next: ThemeMode = e.newValue === 'obsidian' ? 'obsidian' : 'cobalt';
        applyTheme(next, false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [applyTheme]);

  // Global Cmd/Ctrl + K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setResumeOpen(false);
        setSelectedStudy(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll progress bar (rAF-throttled passive listener)
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(Math.max(0, Math.min(1, progress)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Active section protocol tracker via scroll position
  useEffect(() => {
    const ids: SectionId[] = NAV_ITEMS.map((n) => n.id);
    const onScrollSpy = () => {
      const probeY = window.scrollY + window.innerHeight * 0.3;
      let current: SectionId = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScrollSpy, { passive: true });
    onScrollSpy();
    return () => window.removeEventListener('scroll', onScrollSpy);
  }, []);

  const navigateTo = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`COPIED ${PROFILE.email.toUpperCase()}`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, [showToast]);

  const handleSelectSkill = useCallback(
    (skillName: string | null, firstStageId?: string | null) => {
      setActiveSkill(skillName);
      setHighlightedStageId(firstStageId || null);
      if (skillName) {
        showToast(`LINKED SKILL: ${skillName.toUpperCase()}`);
      }
    },
    [showToast]
  );

  const activeNavIndex = NAV_ITEMS.findIndex((n) => n.id === activeSection);
  const activeProtocol =
    NAV_ITEMS[activeNavIndex]?.protocol || '0://HERO';
  const activeSectionIndex = String(Math.max(0, activeNavIndex)).padStart(2, '0');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand focus:text-brand-fg focus:font-mono focus:text-xs"
        >
          Skip to main content
        </a>

        <Header
          activeProtocol={activeProtocol}
          activeSectionIndex={activeSectionIndex}
          scrollProgress={scrollProgress}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={navigateTo}
          onOpenMenu={() => setMenuOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <HeroSection
            theme={theme}
            onExploreArchitecture={() => navigateTo('architecture')}
            onOpenResume={() => setResumeOpen(true)}
          />

          <Suspense fallback={<SectionFallback />}>
            <PillarsSection />
            <CapabilitiesBand
              onSelectCapability={(stageId) => {
                setHighlightedStageId(stageId);
                navigateTo('architecture');
              }}
            />
            <ArchitectureSection
              highlightedStageId={highlightedStageId}
              onHighlightStage={setHighlightedStageId}
            />
            <PrincipleDivider
              onInspectExperience={() => navigateTo('experience')}
            />
            <WorkSection onSelectStudy={setSelectedStudy} />
            <ExperienceSection
              activeSkill={activeSkill}
              onClearSkill={() => {
                setActiveSkill(null);
                setHighlightedStageId(null);
              }}
            />
            <SkillsSection
              activeSkill={activeSkill}
              onSelectSkill={handleSelectSkill}
              onJumpToArchitecture={() => navigateTo('architecture')}
              onJumpToExperience={() => navigateTo('experience')}
            />
            <FaqSection />
            <ContactSection
              onOpenResume={() => setResumeOpen(true)}
              onCopyEmail={handleCopyEmail}
              onToast={showToast}
            />
            <Footer
              theme={theme}
              onToggleTheme={toggleTheme}
              onNavigate={navigateTo}
              onCopyEmail={handleCopyEmail}
            />
          </Suspense>
        </main>

        {/* Native Top-Layer Modals & Drawers */}
        <MenuOverlay
          open={menuOpen}
          theme={theme}
          activeSection={activeSection}
          onClose={() => setMenuOpen(false)}
          onNavigate={navigateTo}
          onOpenResume={() => setResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
        />

        <CommandPalette
          open={paletteOpen}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onNavigate={navigateTo}
          onOpenResume={() => setResumeOpen(true)}
          onToggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <CaseStudyDrawer
          study={selectedStudy}
          onClose={() => setSelectedStudy(null)}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
};

export default App;
