import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MarkdownContent } from './MarkdownContent';

export function AEEMCaseStudy({ source, liveUrl }: { source: string; liveUrl?: string }) {
  const sections = [...source.matchAll(/^## (.+)$/gm)].map((match) => ({
    title: match[1],
    id: match[1]
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, ''),
  }));

  return (
    <main className="dp-project-detail min-h-screen">
      <Navbar />
      <header className="dp-case-intro dp-shell dp-aeem-intro">
        <Link prefetch={false} href="/work" className="dp-case-back dp-meta">
          <ArrowLeft size={14} aria-hidden="true" /> Back to selected work
        </Link>
        <div className="dp-case-meta dp-meta">
          <span>AEEM · Education · Sierra Leone</span>
          <span className="dp-case-status">Live and in use</span>
        </div>
        <div className="dp-aeem-heading">
          <h1 className="dp-display-lg dp-case-title">
            Good work needs <span className="dp-editorial-accent">a clearer way in.</span>
          </h1>
          <div className="dp-aeem-deck">
            <p>
              A website for understanding the organisation, exploring its documented activities and
              finding a way to participate.
            </p>
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="dp-link">
                Visit the working website <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <dl className="dp-aeem-facts">
          <div>
            <dt className="dp-meta">My contribution</dt>
            <dd>Product thinking, content, UX and web development</dd>
          </div>
          <div>
            <dt className="dp-meta">Product status</dt>
            <dd>Live and in use</dd>
          </div>
          <div>
            <dt className="dp-meta">Evidence available</dt>
            <dd>Working product and core-team feedback. Public outcomes not yet measured.</dd>
          </div>
        </dl>
      </header>

      <figure className="dp-shell dp-aeem-figure">
        <div className="dp-aeem-image">
          <Image
            src="/assets/aeem-live-home.webp"
            alt="AEEM's live homepage, showing the education mission, main navigation and links to impact and upcoming events"
            width={1356}
            height={931}
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full"
            priority
          />
        </div>
        <figcaption>
          <span>01 / The working AEEM homepage.</span>
          <span>Captured 8 November 2026. Live content may change.</span>
        </figcaption>
      </figure>

      <section className="dp-case-body dp-shell dp-aeem-body">
        <aside className="dp-aeem-outline">
          <nav aria-label="Case study sections">
            <p className="dp-meta">Inside the project</p>
            <ol>
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="editorial-story dp-case-story">
          <MarkdownContent source={source} />
        </article>
      </section>

      <section className="dp-case-end dp-shell">
        <div>
          <p className="dp-meta">A useful next step</p>
          <h2 className="dp-aeem-next-title">Does your organisation face a similar problem?</h2>
          <p className="dp-aeem-next-copy">
            If people struggle to understand your work or find their way into it, tell me where the
            journey gets difficult.
          </p>
        </div>
        <Link prefetch={false} href="/contact" className="dp-link">
          Talk through the problem <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>
      <Footer />
    </main>
  );
}
