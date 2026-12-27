import React, { useState } from 'react';

interface CrosshairCardProps {
  children: React.ReactNode;
  className?: string;
  invertOnHover?: boolean;
  showCoords?: boolean;
}

export const CrosshairCard: React.FC<CrosshairCardProps> = ({
  children,
  className = '',
  invertOnHover = true,
  showCoords = true,
}) => {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.max(0, Math.round(e.clientX - rect.left)),
      y: Math.max(0, Math.round(e.clientY - rect.top)),
    });
  };

  const handleLeave = () => {
    setCoords(null);
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`group relative overflow-hidden transition-colors duration-200 ease-swiss ${
        invertOnHover ? 'hover:bg-brand hover:text-brand-fg' : ''
      } ${className}`}
    >
      {/* Subtle 1px cursor-tracking crosshair guides */}
      {showCoords && coords && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-px bg-current opacity-15 hidden sm:block"
            style={{ transform: `translateX(${coords.x}px)` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 h-px bg-current opacity-15 hidden sm:block"
            style={{ transform: `translateY(${coords.y}px)` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 font-mono text-[10px] tracking-wider opacity-60 tabular-nums-strict hidden sm:inline"
          >
            X:{String(coords.x).padStart(3, '0')} Y:{String(coords.y).padStart(3, '0')}
          </span>
        </>
      )}
      {children}
    </div>
  );
};
