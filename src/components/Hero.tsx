import { Arrow } from './SwissMarks';
import { HeroPointerSurface } from './HeroPointerSurface';
import Link from 'next/link';

export const Hero = () => {
  return (
    <HeroPointerSurface className="dp-hero" aria-labelledby="hero-title">
      <div className="dp-hero-inner">
        <div className="dp-hero-meta dp-meta">
          <span>DESIGN ENGINEERING · CREATIVE DEVELOPMENT</span>
          <span>INDEPENDENT PRACTICE / FREETOWN, SIERRA LEONE</span>
        </div>

        <div className="dp-hero-stage">
          <div className="dp-hero-copy">
            <p className="dp-hero-author dp-meta">ALHAJI C.M. KALLON</p>
            <h1 id="hero-title" className="dp-hero-title">
              What matters
              <br />
              is what <em>we make.</em>
            </h1>
            <p className="dp-hero-intro">
              Ideas are easy to imagine. Giving them the right form, making sound decisions and
              bringing them into the world takes something more.
            </p>
            <p className="dp-hero-description">
              I work across creative development, product design and software engineering to turn
              considered ideas into things that work.
            </p>
            <div className="dp-hero-actions">
              <Link prefetch={false} href="#work" className="dp-hero-primary">
                Explore selected work <Arrow direction="down-right" />
              </Link>
              <Link prefetch={false} href="/about" className="dp-hero-secondary">
                About the practice <Arrow />
              </Link>
            </div>
          </div>

          <div className="dp-geometry" aria-hidden="true">
            <div className="dp-geometry-plane dp-geometry-plane-back" />
            <div className="dp-geometry-plane dp-geometry-plane-front" />
            <svg className="dp-geometry-drawing" viewBox="0 0 620 620" fill="none">
              <circle cx="330" cy="292" r="214" />
              <circle cx="330" cy="292" r="142" />
              <circle cx="330" cy="292" r="70" />
              <path d="M18 292H602M330 10V600" />
              <path d="M95 95L565 565M565 95L95 565" />
              <path d="M116 10V600M544 10V600" className="dp-geometry-fine" />
              <path d="M18 78H602M18 506H602" className="dp-geometry-fine" />
              <circle cx="330" cy="292" r="8" className="dp-geometry-point" />
              <circle cx="116" cy="292" r="4" className="dp-geometry-point-muted" />
              <circle cx="544" cy="292" r="4" className="dp-geometry-point-muted" />
            </svg>
            <span className="dp-geometry-index dp-meta">FIG. 01 / INTERSECTIONS</span>
          </div>
        </div>

        <div className="dp-hero-foot">
          <span className="dp-meta">A DELIBERATE BALANCE</span>
          <span className="dp-hero-scroll dp-meta">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </span>
        </div>
      </div>
    </HeroPointerSurface>
  );
};
