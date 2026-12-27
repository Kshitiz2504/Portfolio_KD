import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { HeroNode } from '../data/profile';

interface PixelWaveCanvasProps {
  theme: 'cobalt' | 'obsidian';
  /** 'hero' uses crisp light/brand palette; 'overlay' renders subtle inverted squares on dark overlay */
  variant?: 'hero' | 'overlay';
  nodes?: HeroNode[];
  activeNodeId?: string | null;
  onSelectNode?: (id: string) => void;
  showControls?: boolean;
  className?: string;
}

export const PixelWaveCanvas: React.FC<PixelWaveCanvasProps> = ({
  theme,
  variant = 'hero',
  nodes = [],
  activeNodeId = null,
  onSelectNode,
  showControls = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const trailRef = useRef<{ x: number; y: number; life: number }[]>([]);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cellSize = 18;
    let time = 0;

    const palette =
      variant === 'overlay'
        ? theme === 'obsidian'
          ? {
              bg: 'transparent',
              primary: 'rgba(34, 211, 238, 0.22)',
              secondary: 'rgba(230, 237, 247, 0.14)',
              accent: 'rgba(34, 211, 238, 0.45)',
              grid: 'rgba(230, 237, 247, 0.05)',
              spark: 'rgba(34, 211, 238, 0.6)',
            }
          : {
              bg: 'transparent',
              primary: 'rgba(255, 255, 255, 0.2)',
              secondary: 'rgba(255, 255, 255, 0.1)',
              accent: 'rgba(88, 180, 235, 0.44)',
              grid: 'rgba(255, 255, 255, 0.05)',
              spark: '#58B4EB',
            }
        : theme === 'obsidian'
          ? {
              bg: '#06090F',
              primary: '#22D3EE',
              secondary: '#0E7490',
              accent: '#E6EDF7',
              grid: 'rgba(34, 211, 238, 0.09)',
              tint: '#0B1626',
              spark: '#22D3EE',
            }
          : {
              bg: '#FFFFFF',
              primary: '#273338',
              secondary: '#4B5F68',
              accent: '#FFFFFF',
              grid: 'rgba(39, 51, 56, 0.09)',
              tint: '#E3E9EC',
              spark: '#1D6FA5',
            };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Simplified density on narrow viewports for crisp 60fps mobile performance
      cellSize = width < 520 ? 22 : width < 960 ? 18 : 16;
      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      if (variant === 'hero' && palette.bg !== 'transparent') {
        ctx.fillStyle = palette.bg;
        ctx.fillRect(0, 0, width, height);
      }

      const pointer = pointerRef.current;
      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.032;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      const gap = 2;
      const box = Math.max(2, cellSize - gap);

      // Draw crisp stepped data-flow pixel mosaic
      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1);
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);
          const x = c * cellSize;
          const y = r * cellSize;
          const cx = x + cellSize * 0.5;
          const cy = y + cellSize * 0.5;

          // Three layered harmonic waves representing Bronze -> Silver -> Gold streams
          const w1 = Math.sin(nx * 5.2 - t * 1.45 + Math.cos(ny * 2.1 + t * 0.4)) * 0.16 + 0.34;
          const w2 = Math.sin(nx * 3.8 - t * 1.05 + 1.9) * 0.18 + 0.56;
          const w3 = Math.cos(nx * 6.4 - t * 1.75 + 0.6) * 0.12 + 0.74;

          const d1 = Math.abs(ny - w1);
          const d2 = Math.abs(ny - w2);
          const d3 = Math.abs(ny - w3);

          // Subtle stepped quantization noise for authentic packet feel
          const packet = ((c * 7 + r * 13 + Math.floor(t * 4)) % 17) / 17;

          let level = 0; // 0 empty, 1 tint, 2 secondary, 3 primary, 4 inverted accent
          if (d1 < 0.075 || d2 < 0.095 || d3 < 0.065) {
            level = 3;
          } else if (d1 < 0.135 || d2 < 0.155 || d3 < 0.115) {
            level = packet > 0.32 ? 2 : 1;
          } else if ((ny > w2 && ny < w3 && packet > 0.55) || (ny > w1 && ny < w2 && packet > 0.72)) {
            level = 1;
          }

          // Pointer ripple displacement + color inversion trail
          let drawX = x;
          let drawY = y;
          if (pointer.active) {
            const dx = cx - pointer.x;
            const dy = cy - pointer.y;
            const dist = Math.hypot(dx, dy);
            const radius = width < 520 ? 70 : 120;
            if (dist < radius) {
              const force = (1 - dist / radius);
              const ripple = Math.sin(dist * 0.14 - t * 6) * force * 4.5;
              drawX += (dx / (dist || 1)) * ripple;
              drawY += (dy / (dist || 1)) * ripple;
              if (force > 0.45) {
                level = level >= 3 ? 4 : 3;
              } else if (force > 0.22 && level === 0) {
                level = 2;
              }
            }
          }

          // Trail fade-in
          for (let i = 0; i < trail.length; i++) {
            const pt = trail[i];
            const dist = Math.hypot(cx - pt.x, cy - pt.y);
            if (dist < 42 * pt.life) {
              level = level >= 3 ? 4 : 3;
              break;
            }
          }

          if (level === 0) {
            // Very subtle structural hairline cell on hero
            if (variant === 'hero' && (c + r) % 2 === 0 && (c * 3 + r) % 11 === 0) {
              ctx.strokeStyle = palette.grid;
              ctx.lineWidth = 1;
              ctx.strokeRect(drawX + 0.5, drawY + 0.5, box - 1, box - 1);
            }
            continue;
          }

          if (level === 1) {
            ctx.fillStyle = palette.tint || palette.secondary;
            ctx.fillRect(drawX, drawY, box, box);
          } else if (level === 2) {
            ctx.fillStyle = palette.secondary;
            ctx.fillRect(drawX, drawY, box, box);
          } else if (level === 3) {
            // Subtle Glacier Blue micro-spark on sparse wave crest packets
            if (variant === 'hero' && packet > 0.92 && (c + r) % 3 === 0) {
              ctx.fillStyle = palette.spark;
            } else {
              ctx.fillStyle = palette.primary;
            }
            ctx.fillRect(drawX, drawY, box, box);
          } else {
            // Cursor proximity ripple spark in glacier blue
            ctx.fillStyle = palette.spark;
            ctx.fillRect(drawX, drawY, box, box);
          }
        }
      }

      // Draw crisp connecting schematic lines between interactive nodes in hero mode
      if (variant === 'hero' && nodes.length > 1) {
        ctx.save();
        ctx.strokeStyle = theme === 'obsidian' ? 'rgba(230,237,247,0.35)' : 'rgba(39,51,56,0.4)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.lineDashOffset = -t * 20;
        ctx.beginPath();
        nodes.forEach((n, idx) => {
          const px = n.xPct * width;
          const py = n.yPct * height;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      }
    };

    const tick = () => {
      if (!paused && !reducedMotion) {
        time += 0.016;
      }
      drawFrame(time);
      if (!paused && !reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Always draw at least one crisp static frame (for reduced motion or paused state)
    drawFrame(time);
    if (!paused && !reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [theme, variant, paused, reducedMotion, nodes]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };
    if (!reducedMotion && !paused) {
      trailRef.current.push({ x, y, life: 1 });
      if (trailRef.current.length > 16) trailRef.current.shift();
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />

      {/* Interactive Micro-Nodes (Hero only) */}
      {variant === 'hero' &&
        nodes.map((node) => {
          const isActive = activeNodeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode?.(node.id)}
              onMouseEnter={() => onSelectNode?.(node.id)}
              style={{
                left: `clamp(54px, ${node.xPct * 100}%, calc(100% - 54px))`,
                top: `clamp(28px, ${node.yPct * 100}%, calc(100% - 54px))`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap ${
                isActive
                  ? 'bg-brand text-brand-fg border-brand'
                  : 'bg-canvas text-ink border-ink hover:bg-brand hover:text-brand-fg'
              }`}
              aria-pressed={isActive}
              aria-label={`Inspect ${node.label} stage`}
            >
              <span
                className="inline-block w-1.5 h-1.5"
                style={{
                  backgroundColor: isActive
                    ? 'var(--accent-signal-dark)'
                    : 'var(--brand)',
                }}
                aria-hidden="true"
              />
              <span>{node.label}</span>
            </button>
          );
        })}

      {/* Pause/Play Control for WCAG 2.2.2 Compliance */}
      {showControls && variant === 'hero' && !reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 border border-line-light bg-canvas/95 text-ink hover:bg-brand hover:text-brand-fg font-mono text-[10px] uppercase tracking-wider transition-colors"
          aria-label={paused ? 'Play pixel wave animation' : 'Pause pixel wave animation'}
        >
          {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          <span>{paused ? 'PLAY WAVE' : 'PAUSE WAVE'}</span>
        </button>
      )}
    </div>
  );
};
