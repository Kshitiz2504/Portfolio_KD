import React, { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

export const CountUp: React.FC<CountUpProps> = ({
  target,
  prefix = '',
  suffix = '',
  durationMs = 950,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / durationMs);
            // Fast ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(target);
            }
          };
          setDisplay(0);
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums-strict">
      {prefix}
      {display}
      {suffix}
    </span>
  );
};
