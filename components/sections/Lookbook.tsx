import { FullscreenButton } from '../actions';
import { Flipbook } from '../flipbook/Flipbook';

export function Lookbook() {
  return (
    <section className="lookbook" id="lookbook" aria-labelledby="lookbook-title">
      <div className="wrap lookbook-head">
        <div>
          <h2 id="lookbook-title">Discover the Lookbook</h2>
          <p className="deck">Turn the pages and explore the visual stories inside Prestige Lookbook.</p>
        </div>
        <FullscreenButton>Open Fullscreen Lookbook</FullscreenButton>
      </div>
      <Flipbook />
    </section>
  );
}
