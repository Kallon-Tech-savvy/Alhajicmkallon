import { PROTOCOL_SLUGS } from '@/lib/protocol-course';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { getArticleBySlug, KNOWLEDGE_ENTRIES } from '@/packages/content/server';
import { MarkdownContent } from '@/components/MarkdownContent';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return KNOWLEDGE_ENTRIES.filter(({ slug }) => !PROTOCOL_SLUGS.has(slug)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const entry = getArticleBySlug(slug);
  if (!entry || entry.kind !== 'knowledge') return { title: 'Knowledge note not found' };
  return {
    title: entry.title,
    description: entry.excerpt,
    alternates: { canonical: `/learn/${entry.slug}` },
    openGraph: { title: entry.title, description: entry.excerpt, type: 'article' },
  };
}

export default async function LearningGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getArticleBySlug(slug);
  if (!entry || entry.kind !== 'knowledge') notFound();
  const isGlossary = entry.slug === 'essential-glossary';
  return (
    <main className="min-h-screen bg-midnight text-ivory selection:bg-accent/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: entry.title,
            description: entry.excerpt,
            url: `https://alhajikallon.com/learn/${entry.slug}`,
            creator: { '@id': 'https://alhajikallon.com/#person' },
            learningResourceType: isGlossary ? 'Glossary' : 'Practical guide',
            educationalLevel: entry.level,
            teaches: entry.objectives,
            citation: entry.sources,
            datePublished: entry.date,
            author: {
              '@type': 'Person',
              '@id': 'https://alhajikallon.com/#person',
              name: 'Alhaji C.M. Kallon',
              url: 'https://alhajikallon.com/about',
            },
            keywords: entry.topics,
            inLanguage: 'en',
            isPartOf: { '@id': 'https://alhajikallon.com/#website' },
          }),
        }}
      />
      <Navbar />
      <section className="page-intro site-gutter">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/learn"
            className="editorial-kicker inline-flex items-center gap-2 text-accent mb-10"
          >
            <ArrowLeft size={14} />{' '}
            Back to Learning Hub
          </Link>
          <Reveal variant="up">
            <p className="editorial-kicker text-accent mb-5">{entry.category}</p>
            <h1 className="page-title mb-7">{entry.title}</h1>
            <p className="text-muted text-lg leading-relaxed">{entry.excerpt}</p>
          </Reveal>
        </div>
      </section>
      <section className="section-space site-gutter border-b border-border">
        <div className="mx-auto max-w-4xl grid gap-7 md:grid-cols-2">
          <div>
            <p className="text-sm text-[var(--color-muted)]">
              By{' '}
              <Link href="/about" className="hover:underline">
                Alhaji C.M. Kallon
              </Link>{' '}
              · <time dateTime={entry.date}>{entry.date}</time> · {entry.level} · {entry.readTime}
            </p>
            <h2 className="mt-5 mb-2 font-semibold">
              {isGlossary ? 'How to use this reference' : 'Before you start'}
            </h2>
            <ul className="list-disc pl-5 text-sm text-[var(--color-muted)]">
              {entry.prerequisites?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2 className="mt-5 mb-2 font-semibold">
              {isGlossary ? 'What this helps with' : 'What you will practise'}
            </h2>
            <ul className="list-disc pl-5 text-sm text-[var(--color-muted)]">
              {entry.objectives?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <nav aria-label="On this page">
            <h2 className="mb-3 font-semibold">On this page</h2>
            <ul className="space-y-2 text-sm">
              {[...entry.content.matchAll(/^## (.+)$/gm)].map((match) => (
                <li key={match[1]}>
                  <a
                    className="inline-flex min-h-11 items-center py-2 text-[var(--color-accent)] underline underline-offset-4"
                    href={
                      '#' +
                      match[1]
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '')
                    }
                  >
                    {match[1]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <section className="section-space site-gutter">
        <article className="editorial-story max-w-3xl mx-auto">
          <MarkdownContent source={entry.content} />
        </article>
      </section>
      <Footer />
    </main>
  );
}
