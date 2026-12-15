import { config } from '@/lib/config';
import { CurrentYear } from './CurrentYear';
import { Places } from './Places';
import { PrivacyLink } from './PrivacyLink';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <img className="footer-logo" src="/assets/img/logo-ivory.webp" width={900} height={136} loading="lazy" alt="Prestige Lookbook Magazine" />
        <nav aria-label="Footer">
          <a href="#about">About</a>
          <a href="#lookbook">The Lookbook</a>
          <a href="#advertise">Advertise</a>
          <a href="#subscribe">Subscribe</a>
          <a href="#contact">Contact</a>
          {config.social.map(({ label, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener">{label}</a>
          ))}
        </nav>
        <Places />
        <p className="legal">&copy; <CurrentYear /> Prestige Lookbook Magazine. <PrivacyLink /></p>
      </div>
    </footer>
  );
}
