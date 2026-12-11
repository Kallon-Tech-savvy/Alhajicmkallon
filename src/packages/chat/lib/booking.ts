import type { BookingTopic, ChatBookingSuggestion, ChatMessage } from '../shared';

const BOOKING_INTENT_PATTERNS = [
  /\b(book|booking|schedule|reschedule|appointment|calendar|consultation)\b/i,
  /\b(time\s*slot|discovery\s+call|intro\s+call|book\s+a\s+call|schedule\s+a\s+call|book\s+a\s+meeting)\b/i,
  /\b(hire|freelance|contract\s+work|available|availability)\b/i,
  /\b(pricing|hourly\s+rate|project\s+cost|how\s+much)\b/i,
  /\b(get\s+in\s+touch|reach\s+alhaji|contact\s+him|contact\s+alhaji|email\s+address)\b/i,
  /\b(help\s+with\s+my\s+project|start\s+a\s+project|work\s+together|work\s+with\s+(him|alhaji|you))\b/i,
];

const GENERIC_PROMPTS = new Set([
  'can you help with my project?',
  'how do i book a project call?',
  'how can i get in touch?',
  'how can i contact him?',
  'book a call',
  'book a meeting',
  'schedule a call',
]);

const IMPROVE_RE =
  /\b(improve|redesign|audit|fix|existing|refactor|slow|accessibility|performance|update|upgrade)\b/i;
const BUILD_RE =
  /\b(build|develop|create|launch|website|web\s+app|app|backend|api|frontend|software|platform|mvp|system)\b/i;

function classifyTopic(text: string): BookingTopic {
  if (IMPROVE_RE.test(text)) return 'Improve a product';
  if (BUILD_RE.test(text)) return 'Design and build a product';
  return 'Clarify an idea';
}

function summarizeContext(message: string, history: readonly ChatMessage[]): string {
  const userMessages = [...history.filter((m) => m.role === 'user').map((m) => m.content), message]
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0 && !GENERIC_PROMPTS.has(entry.toLowerCase()));
  if (userMessages.length === 0) return '';
  const combined = userMessages.slice(-2).join(' — ');
  return combined.length > 480 ? `${combined.slice(0, 477)}...` : combined;
}

/**
 * Infers whether the visitor is looking to book a conversation or start an enquiry,
 * and derives a non-binding topic and editable draft from their own words.
 */
export function detectBookingSuggestion(
  message: string,
  history: readonly ChatMessage[],
): ChatBookingSuggestion | undefined {
  const matched = BOOKING_INTENT_PATTERNS.some((pattern) => pattern.test(message));
  if (!matched) return undefined;

  const userContext = [
    ...history.filter((entry) => entry.role === 'user').map((entry) => entry.content),
    message,
  ].join(' ');
  const topic = classifyTopic(userContext);
  const isDev = topic === 'Design and build a product' || topic === 'Improve a product';
  const email = isDev ? 'dev@alhajikallon.com' : 'info@alhajikallon.com';
  const ctaLabel =
    topic === 'Improve a product'
      ? 'Prepare product review brief'
      : topic === 'Design and build a product'
        ? 'Prepare project booking brief'
        : 'Prepare discovery call brief';

  return {
    topic,
    email,
    summary: summarizeContext(message, history),
    ctaLabel,
  };
}
