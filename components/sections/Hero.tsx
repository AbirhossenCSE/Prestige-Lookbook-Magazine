import { pageSrc } from '@/lib/magazine';
import { OpenPageButton } from '../actions';
import { Places } from '../Places';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-panel" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Places />
          <h1 id="hero-title">Exceptional Homes Across Dallas–Fort Worth.</h1>
          <p className="lead">
            Prestige Lookbook Homes is a luxury real estate magazine showcasing distinctive properties across the
            Dallas–Fort Worth Metroplex. Explore beautiful interiors, discover the details that make each home unique,
            and connect with the real estate professionals who represent them.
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
              src="/assets/img/cover-dfw.webp"
              width={928}
              height={1057}
              fetchPriority="high"
              alt="Prestige Lookbook Homes, Dallas–Fort Worth Edition cover: a limestone entry with a sweeping staircase and chandelier"
            />
          </OpenPageButton>
        </div>
      </div>
    </section>
  );
}
