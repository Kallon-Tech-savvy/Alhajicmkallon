import { Arrow } from '@/components/SwissMarks';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FeaturedWork } from '@/components/FeaturedWork';
import { Footer } from '@/components/Footer';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Question the obvious',
    description:
      'Examine assumptions. Understand the real problem before committing to a solution.',
  },
  {
    number: '02',
    title: 'Give form to possibility',
    description:
      'Use imagination and design judgement to establish the right direction, structure and experience.',
  },
  {
    number: '03',
    title: 'Make the thinking work',
    description:
      'Bring technical understanding and engineering discipline to the decisions made along the way.',
  },
];

const CAPABILITIES = [
  {
    number: '01',
    name: 'Define',
    title: 'Find the right direction.',
    description:
      'Turn early ideas, opportunities and complex requirements into clear product direction.',
    disciplines: 'Product thinking · Discovery · Creative direction · Technical strategy',
  },
  {
    number: '02',
    name: 'Design',
    title: 'Give the experience its form.',
    description:
      'Shape how a product looks, feels and behaves, bringing purpose and usability into alignment.',
    disciplines: 'Product design · UX/UI · Interaction design · Design systems',
  },
  {
    number: '03',
    name: 'Engineer',
    title: 'Make it work in the real world.',
    description:
      'Build software, systems and integrations that turn considered decisions into dependable working products.',
    disciplines:
      'Software development · System architecture · API integration · Technical implementation',
  },
];

export default function Home() {
  return (
    <main className="editorial-page min-h-screen">
      <Navbar />
      <Hero />

      <section
        id="practice"
        className="dp-practice dp-section site-gutter"
        aria-labelledby="practice-heading"
      >
        <div className="dp-shell">
          <div className="dp-practice-heading">
            <div>
              <p className="dp-meta">02 / The practice</p>
              <h2 id="practice-heading" className="dp-display-lg">
                Good work begins with <em className="dp-editorial-accent">better questions.</em>
              </h2>
            </div>
            <div className="dp-practice-argument">
              <p>
                An idea can be compelling and still be wrong for the problem. A solution can look
                convincing and still fail when put to use.
              </p>
              <p>
                The work begins by understanding what needs to exist, questioning what is taken for
                granted and deciding what is worth pursuing.
              </p>
              <p>
                I approach design and engineering as connected disciplines. One helps determine what
                something should become; the other helps establish how it can work. Each challenges
                and strengthens the other throughout the process.
              </p>
            </div>
          </div>
          <ol className="dp-principles">
            {PRINCIPLES.map((principle) => (
              <li key={principle.number}>
                <span className="dp-meta">{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FeaturedWork />

      <section
        className="dp-capabilities dp-section site-gutter"
        aria-labelledby="capabilities-heading"
      >
        <div className="dp-shell">
          <div className="dp-capabilities-heading">
            <div>
              <p className="dp-meta">04 / Capabilities</p>
              <h2 id="capabilities-heading" className="dp-display-lg">
                From uncertainty to <em className="dp-editorial-accent">something that works.</em>
              </h2>
            </div>
            <p>
              Some projects begin with a clearly defined problem. Others begin with an opportunity,
              an unfinished idea or the sense that something could work better. I bring design
              judgement and engineering together to help make sense of the challenge, establish a
              direction and develop the right response.
            </p>
          </div>
          <ol className="dp-capability-list">
            {CAPABILITIES.map((capability) => (
              <li key={capability.number}>
                <span className="dp-meta">{capability.number}</span>
                <div>
                  <p className="dp-meta">{capability.name}</p>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <span className="dp-capability-disciplines">{capability.disciplines}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="dp-capability-note">
            These are connected capabilities, not mandatory stages. A project may need one, two or
            all three.
          </p>
        </div>
      </section>

      <section className="dp-writing dp-section site-gutter" aria-labelledby="writing-heading">
        <div className="dp-shell dp-writing-layout">
          <div>
            <p className="dp-meta">05 / Writing</p>
            <h2 id="writing-heading" className="dp-display-lg">
              Thinking is part of <em className="dp-editorial-accent">the work.</em>
            </h2>
          </div>
          <div>
            <p>
              I write to examine ideas, question familiar approaches and make sense of things worth
              understanding. Some thoughts require an argument. Others begin as observations,
              questions or discoveries along the way. Both have a place here.
            </p>
            <div className="dp-writing-types">
              <div>
                <span className="dp-meta">Essays</span>
                <p>
                  Developed arguments and explorations on design, engineering, technology,
                  creativity and the decisions shaping what we make.
                </p>
              </div>
              <div>
                <span className="dp-meta">Notes</span>
                <p>Short reflections, questions, discoveries and fragments of ongoing thinking.</p>
              </div>
            </div>
            <Link prefetch={false} href="/writing" className="dp-section-link">
              Explore writing <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="dp-about dp-section site-gutter" aria-labelledby="about-heading">
        <div className="dp-shell dp-about-layout">
          <div>
            <p className="dp-meta">06 / About</p>
            <h2 id="about-heading" className="dp-display-lg">
              Independent by practice.{' '}
              <em className="dp-editorial-accent">Connected by perspective.</em>
            </h2>
          </div>
          <div>
            <p>
              I’m Alhaji C.M. Kallon, an independent design engineer working across design,
              technology and creative development.
            </p>
            <p>
              My practice is shaped by a belief that good work requires more than technical ability
              or visual polish. It requires curiosity, sound judgement and a willingness to take
              responsibility for how an idea develops and what it becomes.
            </p>
            <p>
              I work with founders, businesses and institutions to explore possibilities, make
              considered decisions and build things that serve a real purpose.
            </p>
            <Link prefetch={false} href="/about" className="dp-section-link">
              More about the practice <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
