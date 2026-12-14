import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Arrow } from '@/components/SwissMarks';
import { SERVICES, SERVICE_CHOOSER, SERVICES_OVERVIEW } from '@/lib/services';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

const siteUrl = 'https://alhajikallon.com';

export const metadata: Metadata = {
  title: 'Services',
  description: SERVICES_OVERVIEW.description,
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | Alhaji C.M. Kallon',
    description: SERVICES_OVERVIEW.description,
    url: `${siteUrl}/services`,
    type: 'website',
    images: [{ url: '/assets/brand/alhaji-kallon-identity.jpg', width: 1280, height: 640 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services | Alhaji C.M. Kallon',
    description: SERVICES_OVERVIEW.description,
    images: ['/assets/brand/alhaji-kallon-identity.jpg'],
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${siteUrl}/services#page`,
            url: `${siteUrl}/services`,
            name: 'Services',
            description: SERVICES_OVERVIEW.description,
            isPartOf: { '@id': `${siteUrl}/#website` },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: SERVICES.map((service, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${siteUrl}/services/${service.slug}`,
                name: service.name,
              })),
            },
          }),
        }}
      />
      <Navbar />
      <header className="page-intro site-gutter">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <p className="editorial-kicker mb-6 text-accent">Services / Independent practice</p>
          <h1 className="page-title max-w-4xl">{SERVICES_OVERVIEW.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {SERVICES_OVERVIEW.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link prefetch={false} href="/contact" className="swiss-button">
              Discuss a project{' '}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <Link prefetch={false} href="/work" className="swiss-text-link">
              See the work{' '}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </header>

      <section
        className="section-space site-gutter border-b border-border"
        aria-labelledby="disciplines-heading"
      >
        <div className="mx-auto max-w-[var(--layout-max)]">
          <p className="editorial-kicker text-accent">Three disciplines</p>
          <h2 id="disciplines-heading" className="section-title mt-4 max-w-3xl">
            Three ways I can help.
          </h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {SERVICES.map((service, index) => (
              <li key={service.slug} className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
                <span className="swiss-meta md:col-span-1">0{index + 1}</span>
                <div className="md:col-span-4">
                  <h3 className="text-2xl font-medium leading-snug">
                    <Link
                      prefetch={false}
                      href={`/services/${service.slug}`}
                      className="hover:text-accent"
                    >
                      {service.name}
                    </Link>
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="leading-relaxed">{service.summary}</p>
                  <p className="mt-3 leading-relaxed text-muted">{service.startHere}</p>
                  <Link
                    prefetch={false}
                    href={`/services/${service.slug}`}
                    className="swiss-text-link mt-4"
                    aria-label={`${service.name}: see scope, deliverables and boundaries`}
                  >
                    See scope and deliverables{' '}
                    <span aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section-space site-gutter border-b border-border"
        aria-labelledby="chooser-heading"
      >
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="editorial-kicker text-accent">Where to start</p>
          </div>
          <div className="md:col-span-9">
            <h2 id="chooser-heading" className="section-title max-w-3xl">
              Which one do you need?
            </h2>
            <ul className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
              {SERVICE_CHOOSER.map((entry) => {
                const service = SERVICES.find(({ slug }) => slug === entry.slug);
                return (
                  <li key={entry.slug} className="py-5">
                    <p className="leading-relaxed">“{entry.situation}”</p>
                    <Link
                      prefetch={false}
                      href={`/services/${entry.slug}`}
                      className="swiss-text-link mt-2"
                    >
                      Start with {service?.name}{' '}
                      <span aria-hidden="true">
                        <Arrow />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted">
              If none of these fits, describe what you are trying to do and I will point you to the
              right starting place.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-space site-gutter border-b border-border"
        aria-labelledby="together-heading"
      >
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="editorial-kicker text-accent">How they fit together</p>
          </div>
          <div className="max-w-3xl space-y-5 leading-relaxed md:col-span-9">
            <h2 id="together-heading" className="section-title">
              Separate, or in sequence.
            </h2>
            <p>
              Each service stands on its own. You can take design work to another developer, or ask
              me to build something someone else has designed.
            </p>
            <p>
              They also connect. Design clarifies what to build, consulting settles how to build it
              and development makes it real, with the reasoning carried across each stage.
            </p>
            <p>
              I work as an independent practitioner. Where a project needs skills or capacity beyond
              what I can deliver well, I will say so before anything is agreed.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space site-gutter" aria-labelledby="services-cta-heading">
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="editorial-kicker text-accent">Next step</p>
          </div>
          <div className="md:col-span-9">
            <h2 id="services-cta-heading" className="section-title max-w-3xl">
              Have something worth moving forward?
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              Tell me what you are working on. I will respond with an honest view of whether I can
              help and what the first step would be.
            </p>
            <div className="mt-8">
              <Link prefetch={false} href="/contact" className="swiss-button">
                Discuss a project{' '}
                <span aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
