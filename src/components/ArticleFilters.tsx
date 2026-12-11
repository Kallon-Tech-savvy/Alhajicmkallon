'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Article } from '@/packages/content/types';

// Only the fields used by the list and search controls cross the server/client boundary.
export type WritingListItem = Pick<
  Article,
  'slug' | 'title' | 'excerpt' | 'category' | 'date' | 'topics'
>;

export function ArticleFilters({ entries }: { entries: readonly WritingListItem[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const categories = useMemo(
    () => ['All topics', ...Array.from(new Set(entries.map((entry) => entry.category)))],
    [entries],
  );
  const filtered = entries.filter((entry) => {
    const term = query.trim().toLocaleLowerCase();
    const matchesQuery =
      !term ||
      [entry.title, entry.excerpt, entry.category, ...entry.topics].some((value) =>
        value.toLocaleLowerCase().includes(term),
      );
    return matchesQuery && (category === 'All topics' || entry.category === category);
  });

  return (
    <div>
      {entries.length >= 3 && (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 mb-8">
          <label className="sr-only" htmlFor="writing-search">
            Search notes
          </label>
          <input
            id="writing-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, summaries, topics…"
            className="ui-field"
          />
          <label className="sr-only" htmlFor="writing-category">
            Filter by topic
          </label>
          <select
            id="writing-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="ui-field"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      )}
      {filtered.length ? (
        <div className="divide-y divide-border border border-border">
          {filtered.map((entry) => (
            <Link
              key={entry.slug}
              href={`/writing/${entry.slug}`}
              className="group block bg-midnight p-6 transition-colors hover:bg-surface"
            >
              <p className="editorial-kicker text-accent mb-3">
                {entry.category} · {entry.date}
              </p>
              <h2 className="text-2xl font-medium tracking-tight mb-3 group-hover:text-accent transition-colors">
                {entry.title}
              </h2>
              <p className="text-muted leading-relaxed">{entry.excerpt}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="border border-border bg-surface p-6 text-muted" role="status">
          {entries.length
            ? 'No writing matches those filters. Try another search or topic.'
            : 'Nothing published here yet. My first notes are on their way. For now, read my essays on Substack below.'}
        </p>
      )}
    </div>
  );
}
