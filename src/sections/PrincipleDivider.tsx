import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface PrincipleDividerProps {
  onInspectExperience: () => void;
}

export const PrincipleDivider: React.FC<PrincipleDividerProps> = ({
  onInspectExperience,
}) => {
  return (
    <section
      aria-label="Engineering principle"
      className="border-b border-line-dark bg-dark-panel text-dark-fg"
    >
      <div className="mx-auto max-w-[1440px] border-x border-line-dark px-6 sm:px-10 lg:px-12 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-2">
          <span className="font-mono text-sm sm:text-base tracking-wider text-dark-muted">
            (02)
          </span>
        </div>

        <div className="lg:col-span-8">
          <blockquote className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] leading-[1.16] text-dark-fg">
            &ldquo;A dashboard is only as reliable as the watermark, validation check, and schema contract behind it.&rdquo;
          </blockquote>
        </div>

        <div className="lg:col-span-2 lg:flex lg:justify-end">
          <button
            type="button"
            onClick={onInspectExperience}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider border-b border-dark-fg pb-1 hover:opacity-75 transition-opacity whitespace-nowrap"
          >
            <span>Inspect Experience</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
