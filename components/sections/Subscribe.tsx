import { SubscribeForm } from '../forms/SubscribeForm';

export function Subscribe() {
  return (
    <section className="subscribe" id="subscribe" aria-labelledby="subscribe-title">
      <div className="wrap subscribe-grid">
        <div>
          <h2 id="subscribe-title">Stay Inspired. Stay Connected.</h2>
          <p>Subscribe to receive updates from Prestige Lookbook and discover future digital editions.</p>
        </div>
        <SubscribeForm />
      </div>
    </section>
  );
}
