import { Reveal } from '../Reveal';

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-grid">
        <Reveal className="about-image">
          {/* Replaceable: photography cropped from page 10 of the magazine */}
          <img
            src="/assets/img/staircase-1400.webp"
            srcSet="/assets/img/staircase-800.webp 800w, /assets/img/staircase-1400.webp 1400w"
            sizes="(max-width: 860px) 100vw, 52vw"
            width={1400}
            height={935}
            loading="lazy"
            alt="A tiered crystal chandelier above a sweeping limestone staircase"
          />
        </Reveal>
        <div className="about-copy">
          <p className="eyebrow">About the magazine</p>
          <h2 id="about-title">More Than a Magazine. An Experience.</h2>
          <p className="deck">Made to be left out on the table, picked up, and opened again.</p>
          <p>
            Prestige Lookbook brings together carefully presented businesses, distinctive destinations, and visually
            rich advertising in a magazine designed to be explored and enjoyed.
          </p>
          <p>
            Each business is given room: considered composition, generous space, and photography that does the talking.
          </p>
          <a className="text-link" href="#glimpse">See selected pages</a>
        </div>
      </div>
    </section>
  );
}
