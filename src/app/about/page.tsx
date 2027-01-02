import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

const siteUrl = 'https://alhajikallon.com';
const aboutDescription =
  'The background, working principles and product approach of Alhaji C.M. Kallon, an independent design engineer based in Freetown, Sierra Leone.';

export const metadata: Metadata = {
  title: { absolute: 'About Alhaji C.M. Kallon | Design Engineer' },
  description:
    'Learn about Alhaji C.M. Kallon, a Freetown-based design engineer connecting problem discovery, product thinking, experience design and software engineering.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Alhaji C.M. Kallon | Design Engineer',
    description: aboutDescription,
    url: `${siteUrl}/about`,
    type: 'profile',
    images: [{ url: '/assets/brand/alhaji-kallon-identity.jpg', width: 1280, height: 640 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Alhaji C.M. Kallon | Design Engineer',
    description: aboutDescription,
    images: ['/assets/brand/alhaji-kallon-identity.jpg'],
  },
};

const PRINCIPLES = [
  {
    num: '01',
    title: 'Question the obvious',
    desc: 'Examine assumptions. Understand the real problem before committing to a solution.',
  },
  {
    num: '02',
    title: 'Give form to possibility',
    desc: 'Use imagination and design judgement to establish the right direction, structure and experience.',
  },
  {
    num: '03',
    title: 'Make the thinking work',
    desc: 'Bring technical understanding and engineering discipline to the decisions made along the way.',
  },
];

const BACKGROUND = [
  ['2022', 'Began studying Computer Science at Central University Sierra Leone.'],
  [
    'From 2024',
    'Continued independent study and practical work in software, product thinking and design.',
  ],
  [
    'AEEM',
    'Initiated the education organisation’s website and later volunteered as Chief Operating Officer.',
  ],
  [
    'Current work',
    'Developing the backend of a photography-studio application and working from Freetown.',
  ],
  ['Tools', 'React, TypeScript, Next.js, Vite, Supabase, Express and Cloudflare Workers.'],
] as const;

export default function AboutPage() {
  return (
    <main className="dp-interior-page dp-about-page min-h-screen bg-midnight text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            '@id': `${siteUrl}/about#profile`,
            url: `${siteUrl}/about`,
            name: 'About Alhaji C.M. Kallon',
            description: aboutDescription,
            mainEntity: {
              '@type': 'Person',
              '@id': `${siteUrl}/#person`,
              name: 'Alhaji C.M. Kallon',
            },
            isPartOf: { '@id': `${siteUrl}/#website` },
            inLanguage: 'en',
          }),
        }}
      />
      <Navbar />
      <header className="dp-about-intro dp-shell">
        <p className="dp-meta">ABOUT / FREETOWN, SIERRA LEONE</p>
        <h1 className="dp-display-lg dp-about-title">
          Independent by practice.{' '}
          <span className="dp-editorial-accent">Connected by perspective.</span>
        </h1>
        <div className="dp-about-deck">
          <p>
            I’m Alhaji C.M. Kallon, an independent design engineer working across design, technology
            and creative development.
          </p>
          <p>
            I work with founders, businesses and institutions to explore possibilities, make
            considered decisions and build things that serve a real purpose.
          </p>
        </div>
      </header>

      <section className="dp-about-origin dp-shell" aria-labelledby="about-origin-heading">
        <div className="dp-about-section-label">
          <p className="dp-meta">01 / BACKGROUND</p>
        </div>
        <div className="dp-about-origin-copy">
          <h2 id="about-origin-heading">The work is shaped by its context.</h2>
          <p>
            I live and work in Freetown, Sierra Leone. The conditions in which people actually use
            technology matter to me, from how they find information to what they can rely on.
          </p>
          <p>
            I began studying Computer Science at Central University Sierra Leone in 2022 and
            continued learning through practical work. Building a website for the Africa Education
            Empowerment Movement (AEEM) connected questions about communication and experience with
            the practical decisions involved in making a working product.
          </p>
        </div>
      </section>

      <section
        className="dp-about-perspective dp-shell"
        aria-labelledby="about-perspective-heading"
      >
        <figure className="dp-about-portrait">
          <Image
            src="/assets/9b71762f-5943-4c5b-8a2b-48e47023b178.png"
            alt="Alhaji C.M. Kallon at work"
            width={1402}
            height={1122}
            sizes="(max-width: 768px) 100vw, 520px"
            className="h-auto w-full"
          />
          <figcaption>Working from Freetown, Sierra Leone.</figcaption>
        </figure>
        <div className="dp-about-perspective-copy">
          <p className="dp-meta">02 / THE PERSPECTIVE</p>
          <h2 id="about-perspective-heading">A good implementation starts before the code.</h2>
          <p>
            Who is the product for? What do people need to do? Which constraints matter? Those
            questions shape the decisions I make before choosing an interface or a technology.
          </p>
          <p>
            With AEEM, I initiated the website as a volunteer and later served as the organisation’s
            Chief Operating Officer. That experience brought me closer to both the building and
            operating sides of a digital presence: explaining a mission, helping people find
            information and creating ways to participate.
          </p>
          <Link prefetch={false} href="/work/aeem-digital-presence" className="dp-link">
            Read the AEEM case study
          </Link>
        </div>
      </section>

      <section className="dp-about-principles dp-shell" aria-labelledby="about-principles-heading">
        <div className="dp-about-section-label">
          <p className="dp-meta">03 / WORKING PRINCIPLES</p>
        </div>
        <div className="dp-about-principles-content">
          <h2 id="about-principles-heading">A deliberate balance.</h2>
          <p className="dp-about-principles-intro">
            Good work requires more than technical ability or visual polish. It requires curiosity,
            sound judgement and a willingness to take responsibility for what an idea becomes.
          </p>
          <ol>
            {PRINCIPLES.map((principle) => (
              <li key={principle.num}>
                <span className="dp-meta">{principle.num}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dp-about-background dp-shell" aria-labelledby="about-background-heading">
        <div className="dp-about-section-label">
          <p className="dp-meta">04 / AT A GLANCE</p>
          <h2 id="about-background-heading">Background and practice.</h2>
        </div>
        <dl>
          {BACKGROUND.map(([label, detail]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="dp-about-end dp-shell">
        <div>
          <p className="dp-meta">CONTINUE THE CONVERSATION</p>
          <h2>Have something worth making?</h2>
        </div>
        <Link prefetch={false} href="/contact" className="dp-link">
          Tell me about it
        </Link>
      </section>
      <Footer />
    </main>
  );
}
