import React from 'react';

interface MediaLoopProps {
  variant: 'healthcare' | 'construction' | 'finance' | 'github';
  mediaClip?: string;
  title: string;
}

export const MediaLoop: React.FC<MediaLoopProps> = ({ variant, mediaClip, title }) => {
  if (mediaClip) {
    const isVideo = /\.(mp4|webm)$/i.test(mediaClip);
    if (isVideo) {
      return (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line-light bg-dark-panel">
          <video
            src={mediaClip}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            className="w-full h-full object-cover"
            aria-label={`${title} architecture loop`}
          />
        </div>
      );
    }
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line-light bg-dark-panel">
        <img
          src={mediaClip}
          alt={`${title} architecture preview`}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line-light bg-dark-panel text-dark-fg">
      {/* Hairline dot/grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {variant === 'healthcare' && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-hidden="true">
          {/* Source DB blocks */}
          <rect x="24" y="42" width="66" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="57" y="64" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">SQL / API</text>
          <rect x="24" y="102" width="66" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="57" y="124" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">EVENTS</text>

          {/* Animated flow connectors */}
          <path d="M90 60 L150 90 L150 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" className="pipeline-dash" />
          <path d="M90 120 L150 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" className="pipeline-dash" />

          {/* Medallion Delta Stack */}
          <rect x="150" y="54" width="96" height="28" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <text x="198" y="72" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">BRONZE</text>
          <rect x="150" y="96" width="96" height="28" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeWidth="1.5" />
          <text x="198" y="114" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">SILVER DQ</text>
          <rect x="150" y="138" width="96" height="28" fill="currentColor" fillOpacity="0.92" stroke="currentColor" strokeWidth="1.5" />
          <text x="198" y="156" textAnchor="middle" fill="var(--bg-dark-panel)" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">GOLD DELTA</text>

          {/* Connector to Warehouse */}
          <path d="M246 152 L286 152 L286 112 L300 112" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" className="pipeline-dash" />

          {/* ~160 Table Warehouse Grid */}
          <rect x="300" y="48" width="76" height="128" fill="none" stroke="currentColor" strokeWidth="1.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={310 + (i % 3) * 20}
              y={60 + Math.floor(i / 3) * 20}
              width="14"
              height="14"
              fill="currentColor"
              fillOpacity={i % 4 === 0 ? 0.9 : 0.3}
            />
          ))}
          <text x="338" y="160" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">~160 TBLS</text>
          <text x="24" y="204" fill="currentColor" fillOpacity="0.7" fontSize="8" fontFamily="JetBrains Mono">FLOW://FABRIC_HEALTHCARE_WH</text>
        </svg>
      )}

      {variant === 'construction' && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-hidden="true">
          {/* Stepped Gantt / SCD2 timelines */}
          <rect x="28" y="40" width="84" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="70" y="60" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">ADF / STAGE</text>

          <path d="M112 56 L158 56" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" className="pipeline-dash" />

          <rect x="158" y="40" width="90" height="32" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
          <text x="203" y="60" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">SNOWPIPE</text>

          <path d="M248 56 L288 56" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" className="pipeline-dash" />

          <rect x="288" y="40" width="84" height="32" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
          <text x="330" y="60" textAnchor="middle" fill="var(--bg-dark-panel)" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">STREAM/TASK</text>

          {/* SCD Type 2 history bars */}
          <text x="28" y="102" fill="currentColor" fillOpacity="0.75" fontSize="8" fontFamily="JetBrains Mono">SCD_TYPE_2 HISTORY LEDGER</text>
          <rect x="28" y="112" width="110" height="16" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1" />
          <text x="34" y="123" fill="currentColor" fontSize="7" fontFamily="JetBrains Mono">V1 [CLOSED]</text>
          <rect x="142" y="112" width="110" height="16" fill="currentColor" fillOpacity="0.52" stroke="currentColor" strokeWidth="1" />
          <text x="148" y="123" fill="currentColor" fontSize="7" fontFamily="JetBrains Mono">V2 [CLOSED]</text>
          <rect x="256" y="112" width="116" height="16" fill="currentColor" stroke="currentColor" strokeWidth="1" />
          <text x="262" y="123" fill="var(--bg-dark-panel)" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono">V3 [ACTIVE]</text>

          <rect x="28" y="140" width="180" height="16" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1" />
          <rect x="212" y="140" width="160" height="16" fill="currentColor" fillOpacity="0.85" stroke="currentColor" strokeWidth="1" />
          <rect x="28" y="166" width="244" height="16" fill="currentColor" fillOpacity="0.6" stroke="currentColor" strokeWidth="1" />

          <text x="28" y="204" fill="currentColor" fillOpacity="0.7" fontSize="8" fontFamily="JetBrains Mono">FLOW://SNOWFLAKE_OPS_SCD2</text>
        </svg>
      )}

      {variant === 'finance' && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-hidden="true">
          {/* Bar chart metrics */}
          <rect x="30" y="130" width="26" height="44" fill="currentColor" fillOpacity="0.25" />
          <rect x="64" y="110" width="26" height="64" fill="currentColor" fillOpacity="0.4" />
          <rect x="98" y="92" width="26" height="82" fill="currentColor" fillOpacity="0.6" />
          <rect x="132" y="64" width="26" height="110" fill="currentColor" />

          <line x1="24" y1="174" x2="174" y2="174" stroke="currentColor" strokeWidth="1.5" />
          <text x="30" y="48" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">DAX / SEMANTIC MODEL</text>

          {/* Animated connector to RLS & Automate */}
          <path d="M168 118 L218 118" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" className="pipeline-dash" />

          <rect x="218" y="54" width="154" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="295" y="76" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">POWER BI + RLS</text>

          <rect x="218" y="102" width="154" height="36" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
          <text x="295" y="124" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">POWER AUTOMATE</text>

          <rect x="218" y="150" width="154" height="24" fill="currentColor" />
          <text x="295" y="166" textAnchor="middle" fill="var(--bg-dark-panel)" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">~40% FASTER TURNAROUND</text>

          <text x="24" y="204" fill="currentColor" fillOpacity="0.7" fontSize="8" fontFamily="JetBrains Mono">FLOW://FINANCE_BI_AUTOMATION</text>
        </svg>
      )}

      {variant === 'github' && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-hidden="true">
          {/* Terminal grid & branch diagram */}
          <rect x="28" y="34" width="344" height="148" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="28" y1="60" x2="372" y2="60" stroke="currentColor" strokeWidth="1" />
          <text x="40" y="51" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono">git://github.com/dixitkshitiz25oncloud</text>

          {/* Branch line */}
          <path d="M56 104 L340 104" stroke="currentColor" strokeWidth="2" />
          <path d="M120 104 L156 144 L260 144 L296 104" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" className="pipeline-dash-slow" />

          {[56, 120, 210, 296, 340].map((cx) => (
            <rect key={cx} x={cx - 5} y="99" width="10" height="10" fill="currentColor" />
          ))}
          <rect x="176" y="139" width="10" height="10" fill="var(--bg-dark-panel)" stroke="currentColor" strokeWidth="2" />
          <rect x="228" y="139" width="10" height="10" fill="var(--bg-dark-panel)" stroke="currentColor" strokeWidth="2" />

          <text x="40" y="170" fill="currentColor" fillOpacity="0.75" fontSize="8" fontFamily="JetBrains Mono">OPEN REPOS • AUTOMATION &amp; BOT PROJECTS</text>
          <text x="24" y="204" fill="currentColor" fillOpacity="0.7" fontSize="8" fontFamily="JetBrains Mono">SOURCE://PUBLIC_GITHUB</text>
        </svg>
      )}
    </div>
  );
};
