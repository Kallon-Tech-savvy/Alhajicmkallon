import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ServiceDetail } from '@/components/ServiceDetail';
import { SERVICES, getServiceBySlug } from '@/lib/services';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

const siteUrl = 'https://alhajikallon.com';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Service not found' };

  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | Alhaji C.M. Kallon`,
      description: service.summary,
      url: `${siteUrl}/services/${service.slug}`,
      type: 'website',
      images: [{ url: '/assets/brand/alhaji-kallon-identity.jpg', width: 1280, height: 640 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.name} | Alhaji C.M. Kallon`,
      description: service.summary,
      images: ['/assets/brand/alhaji-kallon-identity.jpg'],
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const url = `${siteUrl}/services/${service.slug}`;

  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: service.name,
                description: service.summary,
                url,
                provider: { '@id': `${siteUrl}/#person` },
                areaServed: 'Worldwide',
              },
              {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                mainEntity: service.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
              },
            ],
          }),
        }}
      />
      <Navbar />
      <ServiceDetail service={service} />
      <Footer />
    </main>
  );
}
