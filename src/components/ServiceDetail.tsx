import Link from 'next/link';
import { Arrow } from './SwissMarks';
import { SERVICES, type Service } from '@/lib/services';
import { PROJECTS } from '@/packages/content/server';

function ListSection({
  id,
  kicker,
  title,
  items,
}: {
  id: string;
  kicker: string;
  title: string;
  items: string[];
}) {
  return (
    <section className="section-space site-gutter border-b border-border" aria-labelledby={id}>
      <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="editorial-kicker text-accent">{kicker}</p>
        </div>
        <div className="md:col-span-9">
          <h2 id={id} className="section-title max-w-3xl">
            {title}
          </h2>
          <ul className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
            {items.map((item) => (
              <li key={item} className="py-4 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** One service page. Used by all three service routes, so the structure stays identical. */
export function ServiceDetail({ service }: { service: Service }) {
  const others = SERVICES.filter(({ slug }) => slug !== service.slug);
  const evidence = service.evidence.flatMap((entry) => {
    const project = PROJECTS.find(({ slug }) => slug === entry.projectSlug);
    return project ? [{ project, note: entry.note }] : [];
  });

  return (
    <>
      <header className="page-intro site-gutter">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <p className="editorial-kicker mb-6 text-accent">
            <Link prefetch={false} href="/services" className="hover:underline">
              Services
            </Link>{' '}
            / {service.name}
          </p>
          <h1 className="page-title max-w-4xl">{service.proposition}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{service.intro}</p>
          <p className="mt-4 max-w-2xl leading-relaxed">{service.startHere}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link prefetch={false} href="/contact" className="swiss-button">
              Discuss a project{' '}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <Link prefetch={false} href="/services" className="swiss-text-link">
              Compare all services{' '}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </header>

      <ListSection
        id="for-whom-heading"
        kicker="Who it is for"
        title="Who this is for."
        items={service.forWhom}
      />
      <ListSection
        id="problems-heading"
        kicker="Problems addressed"
        title="Problems it addresses."
        items={service.problems}
      />
      <ListSection
        id="scope-heading"
        kicker="Scope of work"
        title="What the work can include."
        items={service.scope}
      />
      <ListSection
        id="deliverables-heading"
        kicker="Deliverables"
        title="What you receive."
        items={service.deliverables}
      />
      <ListSection
        id="boundaries-heading"
        kicker="Engagement boundaries"
        title="What is, and is not, included."
        items={service.boundaries}
      />

      <section
        className="section-space site-gutter border-b border-border"
        aria-labelledby="evidence-heading"
      >
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="editorial-kicker text-accent">Project evidence</p>
          </div>
          <div className="md:col-span-9">
            <h2 id="evidence-heading" className="section-title max-w-3xl">
              What I can show.
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted">{service.evidenceIntro}</p>
            {evidence.length > 0 && (
              <ul className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
                {evidence.map(({ project, note }) => (
                  <li key={project.slug} className="py-6">
                    <p className="swiss-meta">{project.role}</p>
                    <h3 className="mt-2 text-xl font-medium leading-snug">
                      <Link
                        prefetch={false}
                        href={`/work/${project.slug}`}
                        className="hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted">{note}</p>
                    <Link
                      prefetch={false}
                      href={`/work/${project.slug}`}
                      className="swiss-text-link mt-4"
                    >
                      Read the case study{' '}
                      <span aria-hidden="true">
                        <Arrow />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section
        className="section-space site-gutter border-b border-border"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="editorial-kicker text-accent">Questions</p>
          </div>
          <div className="md:col-span-9">
            <h2 id="faq-heading" className="section-title max-w-3xl">
              Common questions.
            </h2>
            <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
              {service.faqs.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left marker:hidden">
                    <h3 className="text-base font-medium leading-relaxed md:text-lg">
                      {item.question}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center border border-border font-mono text-sm text-accent transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-3xl pb-2 pt-4 pr-10 leading-7 text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space site-gutter" aria-labelledby="service-cta-heading">
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="editorial-kicker text-accent">Next step</p>
          </div>
          <div className="md:col-span-9">
            <h2 id="service-cta-heading" className="section-title max-w-3xl">
              Tell me what you are trying to move forward.
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              A short description is enough. I will tell you honestly whether I am the right person
              for it, and what the sensible first step would be.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link prefetch={false} href="/contact" className="swiss-button">
                Discuss a project{' '}
                <span aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </div>
            <nav aria-label="Other services" className="mt-12 border-t border-border pt-6">
              <p className="swiss-meta">Other services</p>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      prefetch={false}
                      href={`/services/${other.slug}`}
                      className="swiss-text-link"
                    >
                      {other.name}{' '}
                      <span aria-hidden="true">
                        <Arrow />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
