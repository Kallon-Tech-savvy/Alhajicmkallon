import { CourseProgress } from '@/components/CourseProgress';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PROTOCOL_LESSONS } from '@/lib/protocol-course';
import { serializeJsonLd } from '@/lib/serialize-json-ld';

export const metadata = {
  title: 'Software protocols: a practical course',
  description:
    'A free 12-part protocol course: trace requests, design APIs, handle failure, protect access and build safe integrations. Local labs, reflection and primary sources.',
  alternates: { canonical: '/learn/courses/software-protocols' },
};
const glossary = [
  ['Protocol', 'Rules for messages, their meaning and how participants respond.'],
  ['API', 'An interface through which software exposes data or actions.'],
  ['Transport', 'How data moves between endpoints, such as TCP or QUIC.'],
  ['TLS', 'A protocol for a protected channel; it does not grant business permissions.'],
  ['Contract', 'An explicit agreement about inputs, outputs, errors and behavior.'],
  ['Authentication', 'Establishing who or what is making a request.'],
  ['Authorization', 'Deciding whether that caller may perform this action on this resource.'],
  ['Idempotency', 'Repeated requests have the same intended effect as one request.'],
  ['Webhook', 'An event notification usually delivered to a receiving HTTP endpoint.'],
  ['Acknowledgement', 'Confirmation of a defined stage, which may precede business completion.'],
  ['Backpressure', 'Limiting incoming work when the receiver cannot keep up.'],
  ['Trace', 'Related observations of one operation as it crosses system boundaries.'],
];
export default function ProtocolCourse() {
  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'Course',
            '@id': 'https://alhajikallon.com/learn/courses/software-protocols#course',
            name: 'Software protocols: a practical course',
            description: metadata.description,
            url: 'https://alhajikallon.com/learn/courses/software-protocols',
            inLanguage: 'en',
            isAccessibleForFree: true,
            provider: { '@id': 'https://alhajikallon.com/#person' },
            educationalLevel: 'Beginner through junior developer',
            teaches: [
              'Trace requests',
              'Design API contracts',
              'Test retries and access boundaries',
              'Review integrations',
            ],
            hasPart: PROTOCOL_LESSONS.map((lesson, i) => ({
              '@type': 'LearningResource',
              name: lesson.title,
              position: i + 1,
              url: `https://alhajikallon.com/learn/courses/software-protocols/${lesson.slug}`,
            })),
          }),
        }}
      />
      <header className="page-intro site-gutter">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <Link
            prefetch={false}
            href="/knowledge"
            className="editorial-kicker inline-flex items-center gap-2 text-accent transition-colors hover:text-ivory"
          >
            ← Learning hub
          </Link>
          <p className="editorial-kicker mb-4 mt-8 text-muted">
            A practical course · 12 lessons · Free to read
          </p>
          <h1 className="page-title max-w-4xl">
            Understand what happens
            <br />
            <span>between systems.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Study how systems communicate, what their protocols guarantee and where those guarantees
            end. Use a gallery workflow to inspect requests, design contracts and test behavior
            under failure.
          </p>
          <div className="mt-7 flex flex-wrap gap-5">
            <Link
              prefetch={false}
              href={`/learn/courses/software-protocols/${PROTOCOL_LESSONS[0].slug}`}
              className="ui-primary"
            >
              Start lesson 1
            </Link>
            <a href="#course-lessons" className="editorial-link">
              Browse the lessons ↓
            </a>
          </div>
        </div>
      </header>
      <CourseProgress lessons={PROTOCOL_LESSONS.map(({ slug, title }) => ({ slug, title }))} />
      <section
        aria-labelledby="offline-course-title"
        className="site-gutter border-b border-border py-8"
      >
        <div className="mx-auto max-w-4xl">
          <h2 id="offline-course-title" className="text-xl font-medium">
            Study without a connection
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Keep a dated copy of all 12 lessons, diagrams, worked answers and the local lab source.
            The guide opens in a browser and can be printed. It does not include your saved website
            progress; keep practice notes in a separate file. External references still need a
            connection.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <a href="/downloads/protocol-course-offline.html" download className="editorial-link">
              Download offline guide · HTML ↓
            </a>
            <a href="/downloads/protocol-practice-notebook.md" download className="editorial-link">
              Download practice notebook · Markdown ↓
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">
            Edition: 10 November 2026. The online course may receive later revisions.
          </p>
        </div>
      </section>
      <section className="section-space site-gutter">
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium">Learn the mechanism. Test the claim.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              The course follows a fictional gallery service used by a photographer and a client.
              Each technical decision is examined against a concrete requirement: protect private
              records, avoid duplicate writes, recover confirmed state and explain uncertain
              outcomes.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Each lesson develops the concepts, explains a mechanism, works through an inference
              and sets a practical investigation. Assessments require evidence and an account of the
              assumptions under which the result holds.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-medium">Before you start</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
              <li>
                Basic JavaScript is enough to begin. Later lessons introduce TypeScript contracts
                and server-side work.
              </li>
              <li>
                Use a computer with Node.js 22 or later, a terminal and browser developer tools for
                the labs. Reading works on a phone.
              </li>
              <li>
                Download the{' '}
                <a
                  href="/downloads/protocol-lab.mjs"
                  download
                  className="text-accent underline underline-offset-4"
                >
                  local practice server
                </a>
                . No packages, paid services or API keys are required for the core labs.
              </li>
              <li>
                The server binds to your own computer and resets on restart. Its fake tokens and
                memory storage are teaching shortcuts, not production security.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="course-lessons" className="section-space site-gutter border-t border-border">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <h2 className="text-3xl font-medium tracking-tight">The course</h2>
          <p className="mb-8 mt-3 max-w-2xl leading-relaxed text-muted">
            Suggested pace: one lesson per week. Try 25 minutes reading, 65 minutes experimenting,
            20 minutes breaking things and 10 minutes reflecting. Larger implementation extensions
            can take extra sessions.
          </p>
          <ol className="grid gap-4 md:grid-cols-2">
            {PROTOCOL_LESSONS.map((lesson, i) => (
              <li key={lesson.slug}>
                <Link
                  prefetch={false}
                  href={`/learn/courses/software-protocols/${lesson.slug}`}
                  className="group block h-full border border-border bg-midnight p-6 transition-colors hover:bg-surface"
                >
                  <p className="editorial-kicker text-muted">
                    Lesson {String(i + 1).padStart(2, '0')} ·{' '}
                    {i < 3
                      ? 'Foundations'
                      : i < 6
                        ? 'Contracts and live updates'
                        : i < 9
                          ? 'Trust and reliability'
                          : 'Integration and review'}
                  </p>
                  <h3 className="mt-3 text-xl font-medium tracking-tight group-hover:text-accent transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{lesson.summary}</p>
                  <span className="mt-5 inline-block text-sm font-medium text-accent">
                    Read and practise →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-space site-gutter border-t border-border">
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium">What you will leave with</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
              <li>A request map and an API contract another developer can understand.</li>
              <li>Evidence from timeout, retry, validation and cross-studio access tests.</li>
              <li>
                A real-time update decision, signed-event receiver design and safe debugging note.
              </li>
              <li>
                A small capstone with an honest account of what works and what remains unproven.
              </li>
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              The course is adapted from my software-protocol learning guide and roadmap. Primary
              references appear within each lesson. It offers practice and review criteria, not
              certification or a guarantee of production readiness.
            </p>
          </div>
          <aside className="border border-border bg-surface p-6">
            <h2 className="text-2xl font-medium">When you get stuck</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-muted">
              <li>Write what you expected and what you actually observed.</li>
              <li>
                Name the smallest boundary you can test: connection, HTTP, data, identity or
                business rule.
              </li>
              <li>Change one thing, repeat the test and save the result.</li>
              <li>Explain the result in your own words before reading another tutorial.</li>
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Separate observation exercises from implementation extensions. Record which you
              completed and which guarantees you have actually tested.
            </p>
          </aside>
        </div>
      </section>
      <section className="section-space site-gutter border-t border-border">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <h2 className="text-2xl font-medium">A small glossary to return to</h2>
          <dl className="mt-6 grid gap-x-10 md:grid-cols-2">
            {glossary.map(([term, meaning]) => (
              <div key={term} className="border-b border-border py-4">
                <dt className="font-medium">{term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{meaning}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
            Found an unclear explanation or a failing example?{' '}
            <Link
              prefetch={false}
              href="/contact"
              className="text-accent underline underline-offset-4"
            >
              Suggest a correction
            </Link>
            . Include the lesson, what you tried and the result, with secrets removed.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
