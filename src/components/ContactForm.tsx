'use client';

import React, { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';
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
    organization: '',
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
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(
    () => () => {
      pendingRequest.current?.abort();
      pendingRequest.current = null;
    },
    [],
  );

  // Move focus to the confirmation so keyboard and screen-reader users land on the outcome.
  useEffect(() => {
    if (status === 'success') successHeading.current?.focus();
  }, [status]);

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
        setFormData({ name: '', email: '', organization: '', message: '' });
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
    <Reveal variant="up" delay={80} className="dp-contact-form">
      <div className="dp-contact-form-inner">
        {turnstileSiteKey && (
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setScriptReady(true)}
          />
        )}

        {status !== 'success' ? (
          <form onSubmit={handleSubmit} className="dp-contact-form-fields">
            <div className="dp-contact-form-heading">
              <p className="dp-meta">01 / YOUR ENQUIRY</p>
              <h2>Start with what you know.</h2>
              <p>There is no need for a finished brief. A clear first thought is enough.</p>
            </div>

            {draftLoadedFromChat && (
              <div role="status" className="ui-notice dp-contact-chat-notice">
                <p>
                  A brief has been prepared from your chat notes. Review the topic and message, add
                  your name and email, and send when ready.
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

            <fieldset className="dp-contact-topic-fieldset">
              <legend className="ui-label">
                What are you exploring? <span>Optional</span>
              </legend>
              <div className="dp-contact-topic-list">
                {CONTACT_INTENTS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedIntent(selectedIntent === option ? '' : option)}
                    disabled={status === 'loading'}
                    aria-pressed={selectedIntent === option}
                    className="dp-contact-topic"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="dp-contact-field-grid">
              <div className="dp-contact-field-group">
                <label htmlFor="contact-name" className="ui-label">
                  <span>Name</span>
                  <span className="dp-contact-required">Required</span>
                </label>
                <input
                  id="contact-name"
                  disabled={status === 'loading'}
                  name="name"
                  autoComplete="name"
                  type="text"
                  minLength={2}
                  maxLength={120}
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="ui-field"
                  placeholder="Your name"
                />
              </div>

              <div className="dp-contact-field-group">
                <label htmlFor="contact-email" className="ui-label">
                  <span>Email</span>
                  <span className="dp-contact-required">Required</span>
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
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="dp-contact-field-group dp-contact-organization-group">
              <label htmlFor="contact-organization" className="ui-label">
                <span>Organisation</span>
                <span className="dp-contact-required">Optional</span>
              </label>
              <input
                id="contact-organization"
                disabled={status === 'loading'}
                name="organization"
                autoComplete="organization"
                type="text"
                maxLength={120}
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                className="ui-field"
                placeholder="Organisation or business name"
              />
            </div>

            <div className="dp-contact-field-group">
              <label htmlFor="contact-message" className="ui-label">
                <span>Tell me what you&apos;re working towards.</span>
                <span className="dp-contact-required">Required</span>
              </label>
              <textarea
                required
                minLength={10}
                id="contact-message"
                disabled={status === 'loading'}
                name="message"
                rows={6}
                maxLength={5000}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="ui-field dp-contact-message"
                placeholder="What are you trying to make possible?"
                aria-describedby="contact-message-help"
              />
              <p id="contact-message-help" className="dp-contact-help">
                What is happening now? What isn&apos;t working? What would you like to be different?
                A few sentences are enough to begin.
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

            <div className="dp-contact-verification">
              {turnstileSiteKey ? (
                <>
                  <div ref={captchaElement} aria-label="Spam protection verification" />
                  <p>Verification helps protect this form from spam.</p>
                </>
              ) : (
                <p>
                  Direct submission is not configured yet. You can still prepare an email draft
                  below.
                </p>
              )}
            </div>

            <div className="dp-contact-submit-row">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="ui-primary dp-contact-submit"
              >
                {status === 'loading' ? (
                  'Sending…'
                ) : (
                  <>
                    {turnstileSiteKey ? 'Send enquiry' : 'Open email draft'}
                    <Send size={15} aria-hidden="true" />
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={openDraft}
                className="ui-ghost dp-contact-email-draft"
                disabled={status === 'loading'}
              >
                Email me instead
              </button>
            </div>

            <p className="dp-contact-privacy-note">
              Your details are used to respond to your enquiry.{' '}
              <Link prefetch={false} href="/privacy">
                Read the privacy note
              </Link>
              .
            </p>

            {/* Always mounted so assistive tech registers the region before its content changes. */}
            <div role="status" aria-live="polite" aria-atomic="true" className="dp-contact-live">
              {(status === 'error' || status === 'fallback') && (
                <div
                  className={`ui-notice dp-contact-status ${status === 'error' ? 'ui-notice-error' : ''}`}
                >
                  <p
                    className={`font-body text-sm leading-relaxed ${
                      status === 'error' ? 'text-danger' : 'text-warning'
                    }`}
                  >
                    {statusMessage ||
                      'Your message has not been confirmed. Please retry or open an email draft.'}
                  </p>
                </div>
              )}
            </div>
          </form>
        ) : (
          <div role="status" aria-live="polite" className="dp-contact-success">
            <div className="dp-contact-success-icon">
              <CheckCircle2 size={28} aria-hidden="true" />
            </div>
            <div>
              <p className="dp-meta">MESSAGE RECEIVED</p>
              <h2 ref={successHeading} tabIndex={-1}>
                Enquiry submitted.
              </h2>
              <p>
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
          </div>
        )}
      </div>
    </Reveal>
  );
}
