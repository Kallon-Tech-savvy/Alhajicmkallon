/** Browser-safe conversation contract. Provider details stay private. */
export const MAX_MESSAGE_LENGTH = 800;
export const MAX_HISTORY_MESSAGES = 12;
export const CHAT_BOOKING_DRAFT_KEY = 'alhajikallon:booking-draft:v1';
/** Visible starters are covered by local FAQs; they must not require an AI key. */
export const CHAT_STARTER_QUESTIONS = [
  'What does a design engineer do?',
  'Can you help with my project?',
  'How do I book a project call?',
  'Show me your best work',
] as const;
export type BookingTopic =
  | 'Clarify an idea'
  | 'Design and build a product'
  | 'Improve a product'
  | 'Something else';
export interface ChatBookingSuggestion {
  topic: BookingTopic;
  email: 'info@alhajikallon.com' | 'dev@alhajikallon.com';
  summary: string;
  ctaLabel: string;
}
export interface ChatBookingDraft {
  intent: BookingTopic;
  message: string;
  preferredTime?: string;
}
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
export interface ChatResponse {
  reply?: string;
  error?: string;
  booking?: ChatBookingSuggestion;
}
