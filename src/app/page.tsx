import { Arrow, Asterisk } from '@/components/SwissMarks';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FeaturedWork } from '@/components/FeaturedWork';
import { Footer } from '@/components/Footer';
import { SERVICES } from '@/lib/services';

const PROBLEMS = [
  {
    title: 'The problem is not yet clear.',
    description:
      'Everyone involved describes it differently, so it is hard to decide what to build first.',
  },
  {
    title: 'Decisions are made too late.',
    description:
      'Structure, technology and scope get settled by default, and they are costly to change.',
  },
  {
    title: 'The experience asks too much.',
    description: 'Even a sound idea loses people when they cannot tell what to do next.',
  },
  {
    title: 'The build is not dependable.',
    description:
      'Software that works in a demo can still fail on real data, real devices and real connections.',
  },
];

const PRACTICE = [
  {
    title: 'Understand the problem.',
    disclosure: 'How I examine the problem',
    description:
      'Start with the people affected, the task they need to complete and what is getting in their way.',
    detail:
      'I look at the current process, what is known and what still needs checking. The aim is to agree which problem deserves attention and how you will recognise improvement.',
  },
  {
    title: 'Decide what to do first.',
    disclosure: 'How I reach a decision',
    description: 'Choose the smallest useful step, and be able to explain why.',
    detail:
      'I set out the options, the trade-offs and what each one assumes, so the decision can be explained and revisited when new evidence arrives.',
  },
  {
    title: 'Design it, then build it carefully.',
    disclosure: 'What I check along the way',
    description:
      'Turn the agreed approach into a clear experience and working software that supports the task.',
    detail:
      'I work through the journey, labels, content and interface before adding detail. Early designs show whether people can complete the task and recover when something goes wrong. In the build I consider access, data, errors, performance and the conditions people use the product in.',
  },
  {
    title: 'Learn from use and improve.',
    disclosure: 'What happens after release',
    description: 'Check the result against the task it was meant to support.',
    detail: 'What I observe after release shows what to improve next, and what to leave alone.',
  },
];

export default function Home() {
  return (
    <main className="editorial-page min-h-screen">
      <Navbar />
      <Hero />
      <section
        className="swiss-problem site-gutter section-space"
        aria-labelledby="problem-heading"
      >
        <div className="mx-auto grid max-w-[var(--layout-max)] gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="swiss-meta section-index">The gap</p>
            <h2 id="problem-heading" className="section-title mt-4">
              Good ideas need more than good intentions.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Most ideas do not stall because they were bad. They stall in the space between the
              idea and something people can use.
            </p>
          </div>
          <div className="md:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {PROBLEMS.map((problem) => (
                <li key={problem.title} className="py-5">
                  <h3 className="text-lg font-medium leading-snug">{problem.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{problem.description}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-xl leading-relaxed">
              Closing that gap takes structured thinking, sound decisions, thoughtful design and
              careful engineering. That is the work I do.
            </p>
          </div>
        </div>
      </section>

      <section
        className="swiss-services site-gutter section-space"
        aria-labelledby="services-heading"
      >
        <div className="mx-auto max-w-[var(--layout-max)]">
          <div className="swiss-section-heading">
            <div>
              <p className="swiss-meta section-index">Services</p>
              <h2 id="services-heading">
                Three ways
                <br />I can help.
              </h2>
            </div>
            <p className="max-w-sm text-muted">
              Each stands on its own, and they work well in sequence.{' '}
              <Link prefetch={false} href="/services" className="swiss-text-link">
                Compare all services <Arrow />
              </Link>
            </p>
          </div>
          <ul className="mt-10 grid gap-px border border-border bg-border md:grid-cols-3">
            {SERVICES.map((service, index) => (
              <li key={service.slug} className="flex flex-col bg-midnight p-6">
                <span className="swiss-meta">0{index + 1}</span>
                <h3 className="mt-4 text-2xl font-medium leading-snug">
                  <Link
                    prefetch={false}
                    href={`/services/${service.slug}`}
                    className="hover:text-accent"
                  >
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{service.summary}</p>
                <Link
                  prefetch={false}
                  href={`/services/${service.slug}`}
                  className="swiss-text-link mt-6"
                  aria-label={`${service.name}: read more`}
                >
                  Read more <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedWork />

      <section id="practice" className="swiss-perspective site-gutter" aria-labelledby="perspective-heading">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <div className="perspective-heading">
            <p className="swiss-meta">How I work</p>
            <span className="perspective-star" aria-hidden="true">
              <Asterisk />
            </span>
          </div>
          <div className="perspective-grid">
            <h2 id="perspective-heading">
              People first.
              <br />
              Decisions with
              <br />
              <span>a reason.</span>
            </h2>
            <div className="perspective-copy">
              <p>
                Before choosing a screen or a technology, I want to understand the task someone
                needs to complete and the conditions they are working in.
              </p>
              <p>
                My perspective is shaped by life in Sierra Leone and by my work with AEEM, where I
                initiated the website and later served as Chief Operating Officer.
              </p>
              <p>The balance I aim for: think clearly, design simply, build carefully.</p>
              <Link prefetch={false} href="/about" className="swiss-text-link">
                Read about my background and approach <Arrow />
              </Link>
            </div>
          </div>
          <ol className="practice-steps">
            {PRACTICE.map((step, index) => (
              <li key={step.title}>
                <span className="swiss-meta">0{index + 1}</span>
                <div className="practice-step-copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <details className="mt-4 max-w-2xl">
                    <summary className="inline-block cursor-pointer py-1.5 text-sm font-medium text-[var(--shell-accent)] underline decoration-[color-mix(in_srgb,currentColor_42%,transparent)] underline-offset-4 transition-colors hover:text-[var(--brand-paper)] hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      {step.disclosure}
                    </summary>
                    <p className="mt-3">{step.detail}</p>
                  </details>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="swiss-explore site-gutter" aria-labelledby="explore-heading">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <div className="swiss-section-heading">
            <div>
              <p className="swiss-meta section-index">Writing and learning</p>
              <h2 id="explore-heading">
                Here to read
                <br />
                or learn?
              </h2>
            </div>
            <p className="max-w-sm text-muted">
              Choose an essay to reflect on, a guide to practise with, or a glossary to look up an
              unfamiliar term.
            </p>
          </div>
          <div className="explore-grid">
            <Link prefetch={false} href="/writing" className="explore-card">
              <span className="swiss-meta">Writing / Notes & essays</span>
              <span className="explore-symbol" aria-hidden="true">
                Aa
                <span>
                  <Arrow />
                </span>
              </span>
              <div>
                <h3>Essays and reflections.</h3>
                <p>
                  Personal reflections on identity, ambition and meaning, alongside writing on
                  technology and society.
                </p>
              </div>
              <span className="explore-card-link">
                Browse essays <Arrow />
              </span>
            </Link>
            <Link prefetch={false} href="/knowledge" className="explore-card explore-card-blue">
              <span className="swiss-meta">Learn / Learn by building</span>
              <span className="explore-symbol" aria-hidden="true">
                &#123; &#125;
                <span>
                  <Arrow />
                </span>
              </span>
              <div>
                <h3>Practise a skill. Understand a term.</h3>
                <p>
                  Short development guides, a glossary of design engineering, AI and API terms, and
                  a free 12-part software protocol course.
                </p>
              </div>
              <span className="explore-card-link">
                Choose a guide or look up a term <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
