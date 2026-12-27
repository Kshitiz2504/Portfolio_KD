/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-tint': 'var(--bg-surface-tint)',
        ink: 'var(--ink-primary)',
        'ink-muted': 'var(--ink-muted)',
        brand: 'var(--brand)',
        'brand-hover': 'var(--brand-hover)',
        'brand-fg': 'var(--brand-fg)',
        'accent-line': 'var(--accent-line)',
        'accent-signal': 'var(--accent-signal)',
        'line-light': 'var(--border-light)',
        'line-dark': 'var(--border-dark)',
        'dark-panel': 'var(--bg-dark-panel)',
        'dark-panel-alt': 'var(--bg-dark-panel-alt)',
        'dark-fg': 'var(--fg-dark-panel)',
        'dark-muted': 'var(--fg-dark-muted)',
      },
      borderRadius: {
        sharp: '2px',
      },
      transitionTimingFunction: {
        swiss: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
