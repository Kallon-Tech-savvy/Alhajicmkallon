import { Arrow } from './SwissMarks';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/packages/content/server';

export const FeaturedWork = ({ variant = 'home' }: { variant?: 'home' | 'work' }) => {
  const isWorkPage = variant === 'work';
  const aeem = PROJECTS.find((project) => project.slug === 'aeem-digital-presence');
  const mjStudio = PROJECTS.find((project) => project.slug === 'mj-studio-backend');
  const otherProjects = PROJECTS.filter(
    (project) => !['aeem-digital-presence', 'mj-studio-backend'].includes(project.slug),
  );

  return (
    <section id="work" className="dp-work dp-section site-gutter" aria-labelledby="work-heading">
      <div className="dp-shell">
        <header className="dp-work-heading">
          <div>
            <p className="dp-meta">03 / Selected work</p>
            <h2 id="work-heading" className="dp-display-lg">
              Ideas, put to <em className="dp-editorial-accent">work.</em>
            </h2>
            <p className="dp-work-intro">
              A selection of projects and explorations shaped by curiosity, considered decisions and
              the discipline of making things work.
            </p>
          </div>
          {!isWorkPage && (
            <Link prefetch={false} href="/work" className="dp-section-link">
              Explore the work <Arrow />
            </Link>
          )}
        </header>

        {aeem && (
          <article className="dp-project dp-project-feature">
            <Link
              prefetch={false}
              href={`/work/${aeem.slug}`}
              className="dp-project-visual dp-project-aeem"
              aria-label="Read the AEEM website case study"
            >
              <div className="dp-project-visual-meta">
                <span>AEEM / EDUCATION & COMMUNITY</span>
                <span>01</span>
              </div>
              <div className="dp-project-browser">
                <div className="dp-project-browser-bar">
                  <span aria-hidden="true">● ● ●</span>
                  <span>aeem-w.vercel.app</span>
                  <Arrow />
                </div>
                <Image
                  src="/assets/aeem-live-home.webp"
                  alt="The AEEM homepage showing its mission, navigation and paths to participate"
                  width={1356}
                  height={931}
                  sizes="(max-width: 800px) 90vw, 58vw"
                  className="h-auto w-full"
                />
              </div>
              <span className="dp-project-open" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <div className="dp-project-copy">
              <div className="dp-project-meta">
                <span className="dp-meta">01 / AEEM</span>
                <span className="dp-project-status">Live website</span>
              </div>
              <h3>
                <Link prefetch={false} href={`/work/${aeem.slug}`}>
                  A clearer way to understand and take part.
                </Link>
              </h3>
              <p>
                One website for AEEM’s mission, programmes and ways to volunteer, partner or
                support. The work brought content structure, user experience and development
                together to make the organisation easier to understand and engage with.
              </p>
              <div className="dp-project-footer">
                <span>Product thinking · UX · Development</span>
                <Link
                  prefetch={false}
                  href={`/work/${aeem.slug}`}
                  aria-label="Read the AEEM case study"
                >
                  Read case study <Arrow />
                </Link>
              </div>
              {isWorkPage && (
                <p className="dp-project-evidence">
                  The core team reviewed the pages and navigation positively. Wider visitor outcomes
                  have not been systematically measured.
                </p>
              )}
            </div>
          </article>
        )}

        {mjStudio && (
          <article className="dp-project dp-project-secondary">
            <div className="dp-project-visual dp-project-mj" aria-hidden="true">
              <div className="dp-mj-frame">
                <span className="dp-meta">MJ / PRIVATE DELIVERY</span>
                <div className="dp-mj-lines">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="dp-mj-index">02</div>
                <span className="dp-mj-caption">A considered way to deliver photographs.</span>
              </div>
            </div>
            <div className="dp-project-copy">
              <div className="dp-project-meta">
                <span className="dp-meta">02 / MJ Studio</span>
                <span className="dp-project-status">In development</span>
              </div>
              <h3>
                <Link prefetch={false} href={`/work/${mjStudio.slug}`}>
                  Making private photo delivery work better.
                </Link>
              </h3>
              <p>
                A photography delivery product exploring private client access, gallery workflows
                and dependable delivery. The current work focuses on the system foundations and the
                experience around sharing finished photographs.
              </p>
              <div className="dp-project-footer">
                <span>Product engineering · Privacy · Workflows</span>
                <Link
                  prefetch={false}
                  href={`/work/${mjStudio.slug}`}
                  aria-label="Read MJ Studio development notes"
                >
                  Development notes <Arrow />
                </Link>
              </div>
              {isWorkPage && (
                <p className="dp-project-evidence">
                  Backend tests and database migration checks exist in the repository. The complete
                  photography workflow has not yet been validated for launch.
                </p>
              )}
            </div>
          </article>
        )}

        {otherProjects.length > 0 && (
          <div className="dp-project-archive">
            <div>
              <p className="dp-meta">Further explorations</p>
              <p>Other projects, experiments and work in progress.</p>
            </div>
            <ul>
              {otherProjects.map((project) => (
                <li key={project.slug}>
                  <Link prefetch={false} href={`/work/${project.slug}`}>
                    <span>{project.title}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
