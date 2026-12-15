import { pageSrc, pageSrcSet } from '@/lib/magazine';
import { OpenPageButton } from '../actions';
import { Places } from '../Places';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-panel" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Places />
          <h1 id="hero-title">A World of Refined Living, Beautifully Presented.</h1>
          <p className="lead">
            Discover Prestige Lookbook, a luxury magazine showcasing thoughtfully presented businesses, inspiring
            spaces, and elevated experiences across Highland Park, Preston Hollow, and University Park.
          </p>
          <div className="actions">
            <a className="btn btn-navy" href="#lookbook">Explore the Lookbook</a>
            <a className="btn btn-line" href="#inquiry">Advertise With Us</a>
          </div>
          <p className="hero-sub"><a className="text-link" href="#subscribe">Subscribe to the Digital Lookbook</a></p>
        </div>
        <div className="hero-art">
          <div className="hero-inside" aria-hidden="true">
            <img src={pageSrc(33, '800')} width={800} height={914} alt="" />
          </div>
          <OpenPageButton page={1} className="hero-cover" label="Open the magazine from the cover">
            <img
              src={pageSrc(1)}
              srcSet={pageSrcSet(1)}
              sizes="(max-width: 860px) 72vw, 36vw"
              width={1400}
              height={1600}
              fetchPriority="high"
              alt="Prestige Lookbook Magazine cover: a limestone hotel with navy rooflines, lit at dusk"
            />
          </OpenPageButton>
        </div>
      </div>
    </section>
  );
}
