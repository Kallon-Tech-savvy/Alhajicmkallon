'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Arrow } from './SwissMarks';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { MessageCircle, X, Send, Loader2, RotateCcw, Square, Calendar } from 'lucide-react';
import {
  CHAT_BOOKING_DRAFT_KEY,
  CHAT_STARTER_QUESTIONS,
  MAX_MESSAGE_LENGTH,
} from '@/packages/chat/shared';
import type { BookingTopic, ChatBookingDraft } from '@/packages/chat/shared';
import { useChatConversation } from '@/packages/chat/client';
import { buildContactMailto } from '@/lib/contact-form.mjs';
import { isDevelopmentEnquiry } from '@/lib/contact-intents.mjs';

const BOOKING_TOPICS: readonly BookingTopic[] = [
  'Clarify an idea',
  'Design and build a product',
  'Improve a product',
  'Something else',
];

function MessageContent({ content }: { content: string }) {
  return content.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}
interface ChatWidgetProps {
  initialOpen?: boolean;
  showLauncher?: boolean;
  onClose?: () => void;
}

export function ChatWidget({ initialOpen = false, showLauncher = true, onClose }: ChatWidgetProps) {
  const router = useRouter();
  const [localOpen, setLocalOpen] = useState(initialOpen);
  const open = showLauncher ? localOpen : initialOpen;
  const conversation = useChatConversation();
  const { messages, input, setInput, booking, loading, error, retry } = conversation;
  const [honeypot, setHoneypot] = useState('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<BookingTopic>('Clarify an idea');
  const [preferredTime, setPreferredTime] = useState('');
  const [bookingNotes, setBookingNotes] = useState('');
  const sendMessage = (value = input) => conversation.sendMessage(value, honeypot);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => {
    if (showLauncher) setLocalOpen(false);
    else onClose?.();
    document.querySelector<HTMLButtonElement>('[data-chat-launcher]')?.focus();
  }, [showLauncher, onClose]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    if (open)
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
  }, [messages, loading, open, isBookingOpen]);
  useEffect(() => {
    if (!open) return;
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    };
    const outside = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!panelRef.current?.contains(target) && !target.closest('[data-chat-launcher]')) close();
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open, close]);

  function openBookingComposer() {
    if (booking) {
      setBookingTopic(booking.topic);
      if (booking.summary && !bookingNotes.trim()) {
        setBookingNotes(booking.summary);
      }
    }
    setIsBookingOpen(true);
  }

  function composeBookingMessage(): string {
    const parts: string[] = [];
    if (bookingNotes.trim()) parts.push(bookingNotes.trim());
    if (preferredTime.trim()) parts.push(`Preferred timing / timezone: ${preferredTime.trim()}`);
    return parts.join('\n\n');
  }

  function continueToContactPage() {
    const draft: ChatBookingDraft = {
      intent: bookingTopic,
      message: composeBookingMessage(),
      ...(preferredTime.trim() ? { preferredTime: preferredTime.trim() } : {}),
    };
    try {
      window.sessionStorage.setItem(CHAT_BOOKING_DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* Storage may be unavailable; navigation still opens the contact form. */
    }
    setIsBookingOpen(false);
    if (showLauncher) setLocalOpen(false);
    else onClose?.();
    router.push('/contact');
  }

  function openBookingEmailDraft() {
    window.location.href = buildContactMailto({
      name: '',
      email: '',
      intent: bookingTopic,
      message: composeBookingMessage(),
    });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage();
  }
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void sendMessage();
    }
  }
  const routedEmail = isDevelopmentEnquiry(bookingTopic)
    ? 'dev@alhajikallon.com'
    : 'info@alhajikallon.com';

  return (
    <>
      {showLauncher && (
        <button
          type="button"
          data-chat-launcher
          onClick={() => setLocalOpen(!open)}
          aria-expanded={open}
          aria-controls="chat-panel"
          aria-label={open ? 'Close chat' : 'Ask about my work'}
          className="swiss-chat-launcher fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2"
        >
          {open ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      )}
      {open && (
        <div
          id="chat-panel"
          ref={panelRef}
          role="dialog"
          aria-labelledby="chat-title"
          aria-describedby="chat-description"
          className="ui-chat-panel fixed bottom-24 right-4 z-[70] flex h-[min(38rem,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden text-ivory sm:right-6"
        >
          <header className="flex shrink-0 items-start justify-between gap-3 border-b border-border p-4">
            <div>
              <h2 id="chat-title" className="font-medium">
                Ask about Alhaji
              </h2>
              <p id="chat-description" className="mt-1 text-xs leading-relaxed text-muted">
                AI site assistant · Work, booking and enquiries.
                <br />
                Answers can be incomplete. Check the published pages.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close assistant"
              className="ui-icon-button shrink-0"
            >
              <X size={18} />
            </button>
          </header>
          <div className="ui-chat-toolbar shrink-0">
            <Link href="/work">Case studies</Link>
            <Link href="/contact">Contact Alhaji</Link>
            <button
              type="button"
              onClick={() => (isBookingOpen ? setIsBookingOpen(false) : openBookingComposer())}
              aria-expanded={isBookingOpen}
              className="ui-ghost min-h-11 px-1 text-xs"
            >
              <Calendar size={12} /> {isBookingOpen ? 'Hide brief' : 'Book a call'}
            </button>
            <button
              type="button"
              disabled={loading || (!messages.length && !isBookingOpen)}
              onClick={() => {
                conversation.clearConversation();
                setIsBookingOpen(false);
                setBookingNotes('');
                setPreferredTime('');
                inputRef.current?.focus();
              }}
              className="ui-ghost ml-auto min-h-11 px-0 text-xs"
            >
              <RotateCcw size={12} /> Clear chat
            </button>
          </div>
          <div
            ref={scrollRef}
            role="log"
            aria-label="Conversation"
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={loading}
            className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4"
          >
            {!messages.length && !isBookingOpen && (
              <div>
                <p className="text-lg font-medium tracking-tight">What would you like to know?</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Ask about Alhaji’s work, how he approaches projects, or how to book a call. To
                  arrange a conversation directly, use{' '}
                  <button
                    type="button"
                    onClick={openBookingComposer}
                    className="font-medium text-accent underline underline-offset-4"
                  >
                    Book a call
                  </button>
                  .
                </p>
                <div className="mt-5 grid gap-2">
                  {CHAT_STARTER_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={loading}
                      onClick={() => void sendMessage(question)}
                      className="ui-choice ui-chat-suggestion"
                    >
                      {question} <Arrow />
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((message, i) => (
              <div
                key={i}
                className={message.role === 'user' ? 'ui-chat-user' : 'ui-chat-assistant'}
              >
                <p className="editorial-kicker mb-1.5 opacity-80">
                  {message.role === 'user' ? 'You' : 'Site assistant'}
                </p>
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                  <MessageContent content={message.content} />
                </p>
              </div>
            ))}
            {booking && !isBookingOpen && !loading && (
              <div className="flex items-center justify-between gap-3 border border-border bg-surface p-3.5 text-xs">
                <div className="min-w-0">
                  <p className="editorial-kicker text-accent">{booking.topic}</p>
                  <p className="mt-1 text-muted">Route: {booking.email}</p>
                </div>
                <button
                  type="button"
                  onClick={openBookingComposer}
                  className="ui-primary shrink-0 min-h-10 gap-2 px-3 py-2 text-xs"
                >
                  {booking.ctaLabel} <Arrow />
                </button>
              </div>
            )}
            {isBookingOpen && (
              <div
                aria-label="Prepare a booking brief"
                className="space-y-3 border border-border border-t-2 border-t-[var(--ui-action)] bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="editorial-kicker text-accent">Booking brief</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Prepare your context to send via the contact form or email ({routedEmail}).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsBookingOpen(false)}
                    aria-label="Close booking brief"
                    className="ui-icon-button -mr-2 -mt-2 min-h-9 min-w-9 p-1.5"
                  >
                    <X size={15} />
                  </button>
                </div>
                <div>
                  <p className="ui-label mb-1.5">Topic</p>
                  <div className="flex flex-wrap gap-1.5">
                    {BOOKING_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        aria-pressed={bookingTopic === topic}
                        onClick={() => setBookingTopic(topic)}
                        className="ui-choice min-h-9 px-2.5 py-1.5 text-xs"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="chat-booking-timing" className="ui-label mb-1">
                    Preferred days &amp; timezone (optional)
                  </label>
                  <input
                    id="chat-booking-timing"
                    type="text"
                    maxLength={120}
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder="e.g. Tue/Thu afternoons GMT"
                    className="ui-field min-h-10 py-2 text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="chat-booking-notes" className="ui-label mb-1">
                    Project or question summary
                  </label>
                  <textarea
                    id="chat-booking-notes"
                    rows={2}
                    maxLength={1000}
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    placeholder="What needs to change, and who does it affect?"
                    className="ui-field min-h-16 py-2 text-xs"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={continueToContactPage}
                    className="ui-primary min-h-10 flex-1 justify-center gap-2 px-3 py-2 text-xs"
                  >
                    Continue to contact form <Arrow />
                  </button>
                  <button
                    type="button"
                    onClick={openBookingEmailDraft}
                    className="ui-ghost min-h-10 px-2.5 py-2 text-xs"
                  >
                    Email draft ↗
                  </button>
                </div>
              </div>
            )}
            {loading && (
              <p role="status" className="flex items-center gap-2 text-xs text-muted">
                <Loader2 size={14} className="animate-spin" /> Finding an answer…
              </p>
            )}
          </div>
          {error && (
            <div role="alert" className="ui-notice ui-notice-error mx-4 mb-3 shrink-0">
              <p className="text-danger">{error}</p>
              {retry && (
                <button
                  type="button"
                  onClick={() => void sendMessage(retry)}
                  className="mt-2 min-h-9 font-medium text-accent underline underline-offset-4"
                >
                  Retry question
                </button>
              )}
            </div>
          )}
          <form onSubmit={handleSubmit} className="shrink-0 border-t border-border p-3">
            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            <label htmlFor="chat-message" className="sr-only">
              Your message
            </label>
            <div className="flex items-end gap-2">
              <textarea
                id="chat-message"
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                }}
                onKeyDown={handleKeyDown}
                maxLength={MAX_MESSAGE_LENGTH}
                disabled={loading}
                rows={2}
                placeholder="Ask about work or booking…"
                className="ui-field min-w-0 flex-1 resize-none"
              />
              {loading ? (
                <button
                  type="button"
                  onClick={(event) => {
                    // Aborting can replace this button with Submit before the
                    // browser runs its default action. Prevent a second send.
                    event.preventDefault();
                    conversation.stop();
                  }}
                  aria-label="Stop reply"
                  className="ui-primary min-w-12 shrink-0 justify-center px-3"
                >
                  <Square size={16} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="ui-primary min-w-12 shrink-0 justify-center px-3"
                >
                  <Send size={16} />
                </button>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Avoid private information. Messages may be processed by OpenAI.{' '}
              <Link href="/privacy" className="underline underline-offset-2">
                Privacy
              </Link>
            </p>
          </form>
        </div>
      )}
    </>
  );
}
