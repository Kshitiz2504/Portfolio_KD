import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-[90] transition-all duration-200 ease-swiss ${
        message
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      {message && (
        <div className="flex items-center gap-2.5 border border-brand-fg/40 bg-brand text-brand-fg px-4 py-2.5 font-mono text-xs tracking-wider uppercase">
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
};
