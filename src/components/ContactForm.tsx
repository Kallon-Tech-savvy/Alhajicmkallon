'use client';

import React, { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { Send, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { buildContactMailto } from '@/lib/contact-form.mjs';
import { CONTACT_INTENTS } from '@/lib/contact-intents.mjs';
import { CHAT_BOOKING_DRAFT_KEY } from '@/packages/chat/shared';
import type { ChatBookingDraft } from '@/packages/chat/shared';

type TurnstileApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      action: 'contact';
      size: 'compact' | 'flexible';
      theme: 'auto';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'fallback'>(
    'idle',
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [selectedIntent, setSelectedIntent] = useState<string>('');
  const [draftLoadedFromChat, setDraftLoadedFromChat] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // The site key is public. A build-time override is optional for staging.
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '0x4AAAAAAGF6eqlDlOmcJvuf';
  const [captchaToken, setCaptchaToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [scriptReady, setScriptReady] = useState(false);
  const [widgetSize, setWidgetSize] = useState<'compact' | 'flexible'>('flexible');
  const captchaElement = useRef<HTMLDivElement>(null);
  const captchaWidgetId = useRef<string | undefined>(undefined);
  const showForm = status !== 'success';
  const pendingRequest = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      pendingRequest.current?.abort();
      pendingRequest.current = null;
    },
    [],
  );

  useEffect(() => {
    // Hydrate an optional booking draft passed from the chat widget after initial paint.
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.sessionStorage.getItem(CHAT_BOOKING_DRAFT_KEY);
        if (!raw) return;
        window.sessionStorage.removeItem(CHAT_BOOKING_DRAFT_KEY);
        const parsed = JSON.parse(raw) as Partial<ChatBookingDraft>;
        if (
          typeof parsed.intent === 'string' &&
          (CONTACT_INTENTS as readonly string[]).includes(parsed.intent)
        ) {
          setSelectedIntent(parsed.intent);
        }
        if (typeof parsed.message === 'string' && parsed.message.trim()) {
          setFormData((current) =>
            current.message.trim() ? current : { ...current, message: parsed.message!.trim() },
          );
        }
        setDraftLoadedFromChat(true);
      } catch {
        /* Storage may be unavailable; standard form usage continues unaffected. */
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Cloudflare's flexible widget has a 300px minimum width. Narrow mobile
  // containers need the 150px compact widget instead of horizontal overflow.
  useEffect(() => {
    const element = captchaElement.current;
    if (!showForm || !element) return;
    const syncSize = () => {
      setWidgetSize(element.getBoundingClientRect().width < 300 ? 'compact' : 'flexible');
    };
    syncSize();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(syncSize);
    observer.observe(element);
    return () => observer.disconnect();
  }, [showForm]);

  useEffect(() => {
    if (
      !turnstileSiteKey ||
      !scriptReady ||
      !showForm ||
      !captchaElement.current ||
      !window.turnstile
    )
      return;
    const id = window.turnstile.render(captchaElement.current, {
      sitekey: turnstileSiteKey,
      action: 'contact',
      size: widgetSize,
      theme: 'auto',
      callback: setCaptchaToken,
      'expired-callback': () => setCaptchaToken(''),
      'error-callback': () => setCaptchaToken(''),
    });
    captchaWidgetId.current = id;
    return () => {
      window.turnstile?.remove(id);
      captchaWidgetId.current = undefined;
    };
  }, [turnstileSiteKey, scriptReady, showForm, widgetSize]);

  const resetVerification = () => {
    setCaptchaToken('');
    window.turnstile?.reset(captchaWidgetId.current);
  };

  const openDraft = () => {
    window.location.href = buildContactMailto({ ...formData, intent: selectedIntent });
    setStatus('fallback');
    setStatusMessage(
      'Your email app should open with a draft. Delivery is not confirmed until you send it.',
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pendingRequest.current) return;
    setStatusMessage('');

    if (!turnstileSiteKey) {
      openDraft();
      return;
    }
    if (!captchaToken) {
      setStatus('error');
      setStatusMessage('Please complete the verification before sending your message.');
      return;
    }
    setStatus('loading');
    const controller = new AbortController();
    pendingRequest.current = controller;
    // A hung network must not permanently disable retry and the email-draft fallback.
    const deadline = window.setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        signal: controller.signal,
        body: JSON.stringify({
          ...formData,
          intent: selectedIntent,
          website: honeypot,
          turnstileToken: captchaToken,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (pendingRequest.current !== controller) return;
      const result =
        payload !== null && typeof payload === 'object' && !Array.isArray(payload)
          ? (payload as { ok?: unknown; error?: unknown })
          : null;
      if (response.ok && result?.ok === true) {
        setStatus('success');
        setStatusMessage(
          'Thank you. Your enquiry has been submitted for delivery. I’ll review it and respond when I can.',
        );
        setFormData({ name: '', email: '', message: '' });
        setSelectedIntent('');
        setHoneypot('');
        setCaptchaToken('');
      } else {
        setStatus('error');
        setStatusMessage(
          typeof result?.error === 'string'
            ? result.error + ' Your message has been preserved; try again or open an email draft.'
            : 'The message could not be confirmed. Your message has been preserved; try again or open an email draft.',
        );
        resetVerification();
      }
    } catch {
      if (pendingRequest.current !== controller) return;
      setStatus('error');
      setStatusMessage(
        'Delivery could not be confirmed. Your message is still here. Check whether it arrived before resending, or open an email draft.',
      );
      resetVerification();
    } finally {
      window.clearTimeout(deadline);
      pendingRequest.current = null;
    }
  };

  return (
    <Reveal variant="up" delay={120} className="lg:col-span-7">
      <div className="ui-form-panel">
        {turnstileSiteKey && (
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setScriptReady(true)}
          />
        )}
        {status !== 'success' ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="ui-form-heading">
              <span className="ui-label">Project enquiry or feedback</span>
              <h2>Describe the situation in your own words.</h2>
              <p>
                Your name, email and message are required. Choose a topic if it helps; it is fine to
                be unsure.
              </p>
            </div>
            {draftLoadedFromChat && (
              <div role="status" className="ui-notice flex items-start justify-between gap-3">
                <p>
                  Brief prepared from your chat notes. Review the topic and message, add your name
                  and email, and send when ready.
                </p>
                <button
                  type="button"
                  onClick={() => setDraftLoadedFromChat(false)}
                  className="ui-ghost min-h-8 shrink-0 px-2 py-1 text-xs"
                >
                  Dismiss
                </button>
              </div>
            )}
            <fieldset>
              <legend className="ui-label">What do you need help with? (optional)</legend>
              <div className="flex flex-wrap gap-2">
                {CONTACT_INTENTS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedIntent(option)}
                    disabled={status === 'loading'}
                    aria-pressed={selectedIntent === option}
                    className="ui-choice"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="ui-label">
                  Your name (required)
                </label>
                <input
                  id="contact-name"
                  disabled={status === 'loading'}
                  name="name"
                  autoComplete="name"
                  type="text"
                  maxLength={120}
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="ui-field"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="ui-label">
                  Your email (required)
                </label>
                <input
                  id="contact-email"
                  disabled={status === 'loading'}
                  name="email"
                  autoComplete="email"
                  type="email"
                  maxLength={254}
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="ui-field"
                  placeholder="you@company.com"
                  aria-describedby="contact-email-help"
                />
                <p id="contact-email-help" className="text-xs text-muted">
                  I’ll use this address to reply to you, and to acknowledge your enquiry if
                  confirmations are enabled.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="ui-label">
                What are you trying to achieve? (required)
              </label>
              <textarea
                required
                id="contact-message"
                disabled={status === 'loading'}
                name="message"
                rows={5}
                maxLength={5000}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="ui-field"
                placeholder="Write your message here"
                aria-describedby="contact-message-help"
              />
              <p id="contact-message-help" className="text-xs text-muted">
                What is happening now? Who does it affect? What would you like to be different? A
                few sentences are enough to start; include any timing or budget limits you already
                know.
              </p>
            </div>

            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {turnstileSiteKey ? (
              <div>
                <div ref={captchaElement} aria-label="Spam protection verification" />
                <p className="mt-2 text-xs text-muted">
                  Verification helps protect this form from spam.
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted">
                Direct submission is not configured yet. You can still prepare an email draft below.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="ui-primary w-full transition-colors"
            >
              {status === 'loading' ? (
                'Sending…'
              ) : (
                <>
                  {turnstileSiteKey ? 'Send enquiry' : 'Open email draft'} <Send size={14} />
                </>
              )}
            </button>
            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={openDraft}
                className="ui-ghost inline-flex items-center justify-center"
                disabled={status === 'loading'}
              >
                Open email draft instead
              </button>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                This opens your email app with your message. You will need to send it yourself.
              </p>
            </div>

            {(status === 'error' || status === 'fallback') && (
              <div
                role="status"
                aria-live="polite"
                className={`ui-notice ${status === 'error' ? 'ui-notice-error' : ''}`}
              >
                <p
                  className={`font-body text-sm leading-relaxed ${status === 'error' ? 'text-danger' : 'text-warning'}`}
                >
                  {statusMessage ||
                    'Your message has not been confirmed. Please retry or open an email draft.'}
                </p>
              </div>
            )}
          </form>
        ) : (
          <Reveal
            variant="scale"
            as="div"
            className="py-16 flex flex-col items-center text-center space-y-6"
          >
            <div className="w-14 h-14 border border-border bg-midnight text-accent flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-normal text-ivory">Enquiry submitted</h3>
              <p className="text-muted font-body text-sm mt-2 max-w-xs leading-relaxed">
                {statusMessage ||
                  'Your enquiry has been submitted for delivery. I’ll respond when I can.'}
              </p>
            </div>
            <button
              onClick={() => {
                setStatus('idle');
                setStatusMessage('');
              }}
              className="ui-secondary"
            >
              Write another message
            </button>
          </Reveal>
        )}
      </div>
    </Reveal>
  );
}
