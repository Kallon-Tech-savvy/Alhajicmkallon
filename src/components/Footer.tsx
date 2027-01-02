import { Arrow } from './SwissMarks';
import Link from 'next/link';
import { SUBSTACK_URL } from '@/lib/public-channels';

const SOCIAL_LINKS = [
  { name: 'Substack', href: SUBSTACK_URL },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/alhaji-c-m-k-8b79a225b' },
  { name: 'GitHub', href: 'https://github.com/Kallon-Tech-savvy' },
];

const NAV_LINKS = [
  { name: 'Work', href: '/work' },
  { name: 'Practice', href: '/#practice' },
  { name: 'Writing', href: '/writing' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export const Footer = ({ showInvitation = true }: { showInvitation?: boolean }) => (
  <footer className="dp-footer site-gutter">
    <div className="mx-auto max-w-[var(--layout-max)]">
      {showInvitation && (
        <div className="dp-footer-invitation">
          <div>
            <p className="dp-meta">A conversation begins here</p>
            <h2>Let’s give the right idea a real chance.</h2>
            <p>
              Tell me what you’re working towards, what isn’t working or what you’re still trying to
              figure out.
            </p>
          </div>
          <Link prefetch={false} href="/contact" className="dp-footer-contact">
            Start a conversation <Arrow />
          </Link>
        </div>
      )}
      <div className="dp-footer-details">
        <div>
          <Link prefetch={false} href="/" className="dp-footer-name">
            Alhaji C.M. Kallon
          </Link>
          <p className="dp-meta">Independent Design Engineer</p>
          <p className="dp-footer-principle">A deliberate balance.</p>
          <a href="mailto:contact@alhajikallon.com">contact@alhajikallon.com</a>
        </div>
        <nav aria-label="Footer navigation">
          <p className="dp-meta">Explore</p>
          <ul>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link prefetch={false} href={item.href}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="dp-meta">Elsewhere</p>
          <ul>
            {SOCIAL_LINKS.map((item) => (
              <li key={item.name}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.name} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="dp-footer-colophon dp-meta">
        <span>© {new Date().getFullYear()} Alhaji C.M. Kallon</span>
        <span>Designed and built in Freetown, Sierra Leone.</span>
      </div>
    </div>
  </footer>
);
