import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Code, Users, ArrowRight, Book, Video } from 'lucide-react';
import { SUBSTACK_URL } from '@/lib/public-channels';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

const description =
  'Start a conversation with Alhaji C.M. Kallon about an idea, product or difficult problem. No finished brief is needed.';

export const metadata: Metadata = {
  title: { absolute: 'Contact Alhaji C.M. Kallon | Design Engineer' },
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Alhaji C.M. Kallon',
    description,
    url: 'https://alhajikallon.com/contact',
    type: 'website',
    images: [{ url: '/assets/brand/alhaji-kallon-identity.jpg', width: 1280, height: 640 }],
  },
  twitter: {
    title: 'Contact | Alhaji C.M. Kallon',
    description,
    card: 'summary_large_image',
    images: ['/assets/brand/alhaji-kallon-identity.jpg'],
  },
};

const socialLinks = [
  {
    name: 'LinkedIn',
    detail: 'Professional background and updates',
    icon: <Users size={17} aria-hidden="true" />,
    href: 'https://linkedin.com/in/alhaji-c-m-k-8b79a225b',
  },
  {
    name: 'GitHub',
    detail: 'Code, experiments and project work',
    icon: <Code size={17} aria-hidden="true" />,
    href: 'https://github.com/Kallon-Tech-savvy',
  },
  {
    name: 'Substack',
    detail: 'Essays and notes',
    icon: <Book size={17} aria-hidden="true" />,
    href: SUBSTACK_URL,
  },
  {
    name: 'TikTok',
    detail: 'Short videos and updates',
    icon: <Video size={17} aria-hidden="true" />,
    href: 'https://tiktok.com/Zs9jMKdFNCeJ7-ypwTZ',
  },
  {
    name: 'Facebook',
    detail: 'Community updates',
    icon: <Users size={17} aria-hidden="true" />,
    href: 'https://www.facebook.com/profile.php?id=100072626448471',
  },
];

const siteUrl = 'https://alhajikallon.com';

// Public contact routes only; addresses match the visible page and FAQ. No phone number is published.
const contactStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${siteUrl}/contact#page`,
      url: `${siteUrl}/contact`,
      name: 'Contact Alhaji C.M. Kallon',
      description,
      about: { '@id': `${siteUrl}/#person` },
      mainEntity: { '@id': `${siteUrl}/#person` },
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'general enquiries',
          email: 'info@alhajikallon.com',
          url: `${siteUrl}/contact`,
        },
        {
          '@type': 'ContactPoint',
          contactType: 'technical and development questions',
          email: 'dev@alhajikallon.com',
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <main className="dp-interior-page dp-contact-page min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactStructuredData) }}
      />
      <Navbar />

      <header className="dp-contact-intro page-intro site-gutter">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <Reveal variant="up" className="dp-contact-intro-content">
            <p className="editorial-kicker text-accent">Contact · 07</p>
            <h1 className="page-title">Let&apos;s give the right idea a real chance.</h1>
            <div className="dp-contact-deck">
              <p>
                Whether you&apos;re developing something new, reconsidering what already exists or
                working through a difficult problem, I&apos;d like to understand what you&apos;re
                trying to achieve.
              </p>
              <p>
                Tell me what you&apos;re working towards, what isn&apos;t working or what
                you&apos;re still trying to figure out.
              </p>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="dp-contact-main site-gutter" aria-label="Start a conversation">
        <div className="dp-contact-grid mx-auto max-w-[var(--layout-max)]">
          <ContactForm />

          <aside className="dp-contact-aside" aria-label="Other ways to connect">
            <section className="dp-contact-aside-section">
              <h2 className="editorial-kicker">Direct email</h2>
              <ul className="dp-contact-email-list">
                <li>
                  <span>Projects and general enquiries</span>
                  <a href="mailto:info@alhajikallon.com">info@alhajikallon.com</a>
                </li>
                <li>
                  <span>Technical and development questions</span>
                  <a href="mailto:dev@alhajikallon.com">dev@alhajikallon.com</a>
                </li>
              </ul>
            </section>

            <section className="dp-contact-aside-section">
              <h2 className="editorial-kicker">What happens next</h2>
              <p>
                I’ll read your enquiry and reply by email when I can. We can clarify what needs
                attention and whether I can help. Scope, fees and timing are discussed before any
                work is agreed.
              </p>
            </section>

            <section className="dp-contact-aside-section">
              <h2 className="editorial-kicker">Elsewhere</h2>
              <ul className="dp-contact-social-list">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      <span className="dp-contact-social-icon">{social.icon}</span>
                      <span className="dp-contact-social-copy">
                        <span>{social.name}</span>
                        <small>{social.detail}</small>
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </section>

      <Footer showInvitation={false} />
    </main>
  );
}
