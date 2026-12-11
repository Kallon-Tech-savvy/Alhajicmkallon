import { CHAT_STARTER_QUESTIONS } from '../shared';
import { FAQ_ENTRIES } from './knowledge';

const STARTERS = new Set(CHAT_STARTER_QUESTIONS.map((q) => q.toLowerCase()));

/**
 * Local, zero-cost, zero-latency first pass matcher.
 * Detailed custom enquiries (>14 words, not a visible starter) can fall through
 * to the AI provider when configured so scoping answers stay tailored.
 */
export function matchFaq(
  message: string,
  options: { allowDetailedAi?: boolean } = {},
): string | null {
  const text = message.trim().toLowerCase();
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  if (options.allowDetailedAi && wordCount > 14 && !STARTERS.has(text)) {
    return null;
  }

  let best: { answer: string; score: number } | null = null;

  for (const entry of FAQ_ENTRIES) {
    let score = 0;

    for (const keyword of entry.triggerKeywords) {
      const lowerKeyword = keyword.toLowerCase();

      if (lowerKeyword.includes(' ')) {
        // Multi-word phrases remain safe with standard substring checks
        if (text.includes(lowerKeyword)) score += 1;
      } else {
        // Enforce strict word boundaries for singular terms (prevents matching "caprice" for "price")
        const regex = new RegExp(`\\b${escapeRegExp(lowerKeyword)}\\b`, 'i');
        if (regex.test(text)) score += 1;
      }
    }

    if (score >= entry.minMatches && (!best || score > best.score)) {
      best = { answer: entry.answer, score };
    }
  }

  return best?.answer ?? null;
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
