import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactSectionProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
  onToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenResume,
  onCopyEmail,
  onToast,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [liveError, setLiveError] = useState('');

  // Sync aria-invalid with native :user-invalid post-interaction state (Modern Web Guidance)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const linkError = (el: HTMLInputElement | HTMLTextAreaElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (
        !(el instanceof HTMLInputElement) &&
        !(el instanceof HTMLTextAreaElement)
      ) {
        return;
      }
      const isInvalid = el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback');
      el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      linkError(el, isInvalid);
      if (announce && isInvalid) {
        const errNode = el.dataset.error ? document.getElementById(el.dataset.error) : null;
        if (errNode?.textContent) setLiveError(errNode.textContent.trim());
      } else if (!isInvalid) {
        setLiveError('');
      }
    };

    form.querySelectorAll('input, textarea').forEach((el) => syncAria(el, false));
    const onBlur = (e: FocusEvent) => syncAria(e.target, true);
    const onInput = (e: Event) => syncAria(e.target, false);
    const onInvalid = (e: Event) => syncAria(e.target, false);

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    // Trigger native constraint validation messages post-interaction
    if (!form.checkValidity()) {
      form.querySelectorAll('input, textarea').forEach((el) => {
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
          if (!el.validity.valid) {
            el.classList.add('user-invalid-fallback');
            el.setAttribute('aria-invalid', 'true');
          }
        }
      });
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      return;
    }

    // If Formspree endpoint is configured in profile.ts, submit directly
    if (PROFILE.formspreeEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
        form.reset();
        onToast('MESSAGE SENT SUCCESSFULLY');
        return;
      } catch {
        setStatus('error');
        onToast('FAILED TO SEND — USE MAILTO FALLBACK');
        return;
      }
    }

    // Clean mailto: fallback when no Formspree ID is configured
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Kshitiz,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    onToast('OPENING EMAIL CLIENT');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-line-dark bg-dark-panel text-dark-fg"
    >
      {/* Polite live region for form error announcement */}
      <div className="visually-hidden" aria-live="polite">
        {liveError}
      </div>

      <div className="mx-auto max-w-[1440px] border-x border-line-dark grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-line-dark">
        {/* Left: Oversized CTA & Direct Buttons */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-10">
          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-dark-muted">
              7://CONTACT
            </p>
            <h2
              id="contact-heading"
              className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.035em] leading-[1.02] text-dark-fg"
            >
              Let&apos;s Build Reliable Data Systems.
            </h2>
            <p className="text-sm sm:text-base text-dark-muted leading-relaxed max-w-md pt-1">
              Available for full-time Data Engineering roles (Microsoft Fabric, SQL, Snowflake, ADF, Power BI). Based in {PROFILE.location} — open to global remote and relocation.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-dark-fg bg-dark-fg text-dark-panel hover:opacity-90 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>DOWNLOAD RESUME</span>
              </button>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-line-dark bg-dark-panel-alt text-dark-fg hover:bg-dark-fg hover:text-dark-panel font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>COPY EMAIL</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-line-dark text-dark-fg hover:bg-dark-fg hover:text-dark-panel font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-line-dark text-dark-fg hover:bg-dark-fg hover:text-dark-panel font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-line-dark pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-dark-muted">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-dark-fg underline hover:opacity-80"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="tabular-nums-strict">{PROFILE.phone}</span>
            </div>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 bg-dark-panel-alt">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 max-w-xl"
          >
            <div className="flex items-center justify-between border-b border-line-dark pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-dark-fg">
                MSG://DIRECT_INQUIRY
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-dark-muted">
                {PROFILE.formspreeEndpoint ? 'FORMSPREE ENABLED' : 'MAILTO FALLBACK'}
              </span>
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-dark-fg mb-1.5"
              >
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                data-error="contact-name-error"
                value={name}
                onChange={(e) => {
                  e.currentTarget.classList.remove('user-invalid-fallback');
                  setName(e.target.value);
                }}
                placeholder="Your name or team"
                className="contact-input w-full px-3.5 py-2.5 border border-line-dark bg-dark-panel text-dark-fg placeholder:text-dark-muted/60 font-mono text-sm focus:outline-none focus:border-dark-fg"
              />
              <p id="contact-name-error" className="contact-field-error">
                Error: Please enter your name (at least 2 characters).
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-dark-fg mb-1.5"
              >
                Work Email *
              </label>
              <span id="contact-email-hint" className="block font-mono text-[10px] text-dark-muted mb-1.5">
                Format: you@company.com
              </span>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                aria-describedby="contact-email-hint"
                data-error="contact-email-error"
                value={email}
                onChange={(e) => {
                  e.currentTarget.classList.remove('user-invalid-fallback');
                  setEmail(e.target.value);
                }}
                placeholder="you@company.com"
                className="contact-input w-full px-3.5 py-2.5 border border-line-dark bg-dark-panel text-dark-fg placeholder:text-dark-muted/60 font-mono text-sm focus:outline-none focus:border-dark-fg"
              />
              <p id="contact-email-error" className="contact-field-error">
                Error: Enter an email address in the format you@company.com.
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-dark-fg mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={4}
                data-error="contact-message-error"
                value={message}
                onChange={(e) => {
                  e.currentTarget.classList.remove('user-invalid-fallback');
                  setMessage(e.target.value);
                }}
                placeholder="Role details, data stack, or project scope..."
                className="contact-input w-full px-3.5 py-2.5 border border-line-dark bg-dark-panel text-dark-fg placeholder:text-dark-muted/60 font-mono text-sm focus:outline-none focus:border-dark-fg resize-y"
              />
              <p id="contact-message-error" className="contact-field-error">
                Error: Please include a brief message (at least 10 characters).
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 px-5 py-3 border border-dark-fg bg-dark-fg text-dark-panel hover:opacity-90 disabled:opacity-60 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity"
              >
                {status === 'sent' ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>READY / SENT</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}</span>
                  </>
                )}
              </button>

              {status === 'error' && (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs underline text-dark-fg"
                >
                  Open email client instead
                </a>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
