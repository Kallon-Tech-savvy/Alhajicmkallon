import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { AEEMCaseStudy } from '@/components/AEEMCaseStudy';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { getProjectBySlug, PROJECTS } from '@/packages/content/server';
import { MarkdownContent } from '@/components/MarkdownContent';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project not found' };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, type: 'article' },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  if (project.slug === 'aeem-digital-presence') {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              '@context': 'https://schema.org',
              '@type': 'CreativeWork',
              name: project.title,
              description: project.summary,
              url: `https://alhajikallon.com/work/${project.slug}`,
              creator: { '@id': 'https://alhajikallon.com/#person' },
              isPartOf: { '@id': 'https://alhajikallon.com/#website' },
            }),
          }}
        />
        <AEEMCaseStudy source={project.body ?? project.description} liveUrl={project.links?.live} />
      </>
    );
  }

  const status = project.links?.live
    ? 'Live website'
    : project.role.toLowerCase().includes('in progress')
      ? 'In development'
      : 'Case study';

  return (
    <main className="dp-project-detail min-h-screen selection:bg-accent/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.title,
            headline: project.title,
            description: project.summary,
            url: `https://alhajikallon.com/work/${project.slug}`,
            creator: { '@id': 'https://alhajikallon.com/#person' },
            keywords: project.topics,
            genre: project.role,
            isPartOf: { '@id': 'https://alhajikallon.com/#website' },
          }),
        }}
      />
      <Navbar />
      <header className="dp-case-intro dp-shell">
        <Link href="/work" className="dp-case-back dp-meta">
          <ArrowLeft size={14} aria-hidden="true" /> Back to selected work
        </Link>
        <Reveal variant="up">
          <div className="dp-case-meta dp-meta">
            <span>{project.role}</span>
            <span className="dp-case-status">{status}</span>
          </div>
          <h1 className="dp-display-lg dp-case-title">{project.title}</h1>
          <p className="dp-case-summary">{project.summary}</p>
          {(project.links?.live || project.links?.source) && (
            <div className="dp-case-actions">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dp-link"
                >
                  Visit live project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.links?.source && (
                <a
                  href={project.links.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dp-link"
                >
                  View source code <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
          {project.technologies.length > 0 && (
            <ul className="dp-case-technologies" aria-label="Technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          )}
        </Reveal>
      </header>
      <section className="dp-case-body dp-shell">
        <div className="dp-case-body-label dp-meta">PROJECT NOTES / {project.slug}</div>
        <article className="editorial-story dp-case-story">
          <MarkdownContent source={project.body ?? project.description} />
        </article>
      </section>
      <section className="dp-case-end dp-shell">
        <p className="dp-meta">CONTINUE EXPLORING</p>
        <Link href="/work" className="dp-case-end-link">
          Selected work <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </section>
      <Footer />
    </main>
  );
}
