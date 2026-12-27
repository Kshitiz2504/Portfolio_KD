import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Play, RotateCcw, Terminal } from 'lucide-react';
import { ARCHITECTURE_STAGES, CODE_TABS } from '../data/profile';

interface ArchitectureSectionProps {
  highlightedStageId?: string | null;
  onHighlightStage?: (stageId: string | null) => void;
}

interface LogEntry {
  ts: string;
  text: string;
  stageStep: string;
}

export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({
  highlightedStageId,
  onHighlightStage,
}) => {
  const [activeStageId, setActiveStageId] = useState<string>('transformation');
  const [activeTabId, setActiveTabId] = useState<string>(CODE_TABS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  // Batch simulation state
  const [simRunning, setSimRunning] = useState(false);
  const [simPulseStage, setSimPulseStage] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const timersRef = useRef<number[]>([]);

  const selectedStageId = highlightedStageId || activeStageId;
  const currentStage =
    ARCHITECTURE_STAGES.find((s) => s.id === selectedStageId) || ARCHITECTURE_STAGES[0];
  const currentTab = CODE_TABS.find((t) => t.id === activeTabId) || CODE_TABS[0];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleStageSelect = (stageId: string) => {
    setActiveStageId(stageId);
    onHighlightStage?.(null);
    // Match closest code tab for quick engineer exploration
    const matchingTab = CODE_TABS.find((t) => t.stageId === stageId);
    if (matchingTab) setActiveTabId(matchingTab.id);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Fallback silent ignore
    }
  };

  const formatTs = () => {
    const d = new Date();
    return d.toISOString().split('T')[1].slice(0, 12);
  };

  const handleSimulateBatch = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setSimRunning(true);
    setLogs([
      {
        ts: formatTs(),
        stageStep: 'INIT',
        text: `[SIM] Starting Interactive Pattern Simulation for ${currentTab.filename}...`,
      },
    ]);

    const steps = [
      {
        id: 'sources',
        step: '01',
        delay: 350,
        msg: '[01 SOURCES] Verified source connectivity & schema contract hash (SQL / Snowflake / MongoDB / REST)',
      },
      {
        id: 'ingestion',
        step: '02',
        delay: 950,
        msg: '[02 INGESTION] Computed incremental watermark boundary & staged raw payload in ADLS Gen2 / Stage',
      },
      {
        id: 'transformation',
        step: '03',
        delay: 1600,
        msg: `[03 TRANSFORMATION] ${currentTab.sampleLogLines[1] || 'Applying Medallion Delta MERGE & SCD Type 2'}`,
      },
      {
        id: 'serving',
        step: '04',
        delay: 2250,
        msg: '[04 SERVING & BI] Post-load reconciliation PASSED -> ready for Fabric Warehouse & Power BI refresh',
      },
    ];

    steps.forEach((s) => {
      const tid = window.setTimeout(() => {
        setSimPulseStage(s.id);
        setActiveStageId(s.id);
        setLogs((prev) => [...prev, { ts: formatTs(), stageStep: s.step, text: s.msg }]);
      }, s.delay);
      timersRef.current.push(tid);
    });

    const endId = window.setTimeout(() => {
      setSimRunning(false);
      setSimPulseStage(null);
      setLogs((prev) => [
        ...prev,
        {
          ts: formatTs(),
          stageStep: 'DONE',
          text: '[COMPLETE] Interactive Pattern Simulation finished — 0 errors (illustrative client-side run).',
        },
      ]);
    }, 2800);
    timersRef.current.push(endId);
  };

  const handleResetSim = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setSimRunning(false);
    setSimPulseStage(null);
    setLogs([]);
  };

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-line-light bg-canvas"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-light">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:px-12 border-b border-line-light flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-muted">
              2://ARCHITECTURE
            </p>
            <h2
              id="architecture-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-tight text-ink"
            >
              Interactive Pipeline Explorer
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
            Click any stage from ingestion to serving, inspect pattern code snippets, and simulate a sequential batch run.
          </p>
        </div>

        {/* 4-Stage Horizontal Schematic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 border-b border-line-light">
          {ARCHITECTURE_STAGES.map((stage, idx) => {
            const isSelected = selectedStageId === stage.id;
            const isPulsing = simPulseStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleStageSelect(stage.id)}
                className={`relative p-6 text-left transition-colors duration-150 flex flex-col justify-between gap-5 ${
                  idx < 3 ? 'lg:border-r border-line-light' : ''
                } ${idx % 2 === 0 ? 'sm:border-r lg:border-r border-line-light' : ''} ${
                  idx >= 2 ? 'sm:border-t lg:border-t-0 border-line-light' : ''
                } ${
                  isSelected
                    ? 'bg-brand text-brand-fg'
                    : 'bg-canvas text-ink hover:bg-surface-tint'
                }`}
                aria-pressed={isSelected}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase opacity-90">
                    {isPulsing && (
                      <span
                        className="inline-block w-2 h-2"
                        style={{ backgroundColor: 'var(--accent-signal-dark)' }}
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {stage.step} {isPulsing ? '• RUNNING' : ''}
                    </span>
                  </span>
                  {idx < 3 && (
                    <ArrowRight
                      className="w-4 h-4 hidden lg:block opacity-60"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em] uppercase">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-80 mt-1">{stage.shortDesc}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {stage.tools.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className={`font-mono text-[10px] px-2 py-0.5 border ${
                        isSelected
                          ? 'border-brand-fg/40 text-brand-fg'
                          : 'border-line-light text-ink-muted'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Strip */}
        <div className="p-6 sm:px-10 lg:px-12 border-b border-line-light bg-surface-tint grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              STAGE {currentStage.step} DETAILS
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-ink">
              {currentStage.title}
            </h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {currentStage.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-line-light bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <ul className="lg:col-span-7 space-y-2.5">
            {currentStage.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-ink">
                <span className="font-mono text-xs text-ink-muted mt-1 shrink-0">
                  //0{idx + 1}
                </span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cobalt IDE Panel + Batch Run Console */}
        <div className="bg-dark-panel text-dark-fg">
          {/* IDE Tab Bar & Simulation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-dark px-4 sm:px-6 py-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Architecture code snippets">
              {CODE_TABS.map((tab) => {
                const active = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                      active
                        ? 'bg-dark-fg text-dark-panel border-dark-fg font-semibold'
                        : 'bg-transparent text-dark-muted border-line-dark hover:text-dark-fg hover:border-dark-fg/60'
                    }`}
                  >
                    {tab.filename}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line-dark font-mono text-[11px] uppercase tracking-wider text-dark-fg hover:bg-dark-fg hover:text-dark-panel transition-colors"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>COPY CODE</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSimulateBatch}
                disabled={simRunning}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-dark-fg bg-dark-fg text-dark-panel font-mono text-[11px] font-semibold uppercase tracking-wider hover:opacity-90 disabled:opacity-60 transition-opacity"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{simRunning ? 'SIMULATING...' : 'SIMULATE BATCH RUN'}</span>
              </button>

              {logs.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetSim}
                  className="inline-flex items-center justify-center p-1.5 border border-line-dark text-dark-muted hover:text-dark-fg hover:border-dark-fg transition-colors"
                  aria-label="Clear simulation console"
                  title="Clear logs"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Code Description Sub-bar */}
          <div className="px-4 sm:px-6 py-2.5 border-b border-line-dark bg-dark-panel-alt flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-dark-muted">
            <span>{currentTab.description}</span>
            <span className="uppercase tracking-wider border border-line-dark px-2 py-0.5 text-[10px]">
              {currentTab.language}
            </span>
          </div>

          {/* Code Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-line-dark">
            <div className="lg:col-span-8 p-4 sm:p-6 overflow-x-auto">
              <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-dark-fg">
                <code>{currentTab.code}</code>
              </pre>
            </div>

            {/* Interactive Simulation Console */}
            <div className="lg:col-span-4 bg-dark-panel-alt p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-line-dark pb-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-dark-fg font-semibold">
                    <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>CONSOLE OUTPUT</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-dark-muted">
                    Interactive Pattern Simulation
                  </span>
                </div>

                {logs.length === 0 ? (
                  <p className="font-mono text-xs text-dark-muted leading-relaxed">
                    Click &ldquo;SIMULATE BATCH RUN&rdquo; to step packets sequentially through
                    stages 01 → 04 and emit illustrative execution logs.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1" aria-live="polite">
                    {logs.map((entry, idx) => (
                      <div key={idx} className="font-mono text-[11px] leading-relaxed">
                        <span className="text-dark-muted mr-2 tabular-nums-strict">
                          [{entry.ts}]
                        </span>
                        <span
                          className={
                            entry.stageStep === 'DONE' || entry.text.includes('PASSED')
                              ? ''
                              : 'text-dark-fg'
                          }
                          style={
                            entry.stageStep === 'DONE' || entry.text.includes('PASSED')
                              ? { color: 'var(--accent-signal-dark)' }
                              : undefined
                          }
                        >
                          {entry.text}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <p className="font-mono text-[10px] text-dark-muted border-t border-line-dark pt-3 leading-relaxed">
                NOTE: Code snippets and run logs are anonymized pattern illustrations — no client schemas or production data shown.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
