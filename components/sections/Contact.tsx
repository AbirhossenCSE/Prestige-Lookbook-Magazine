import { config } from '@/lib/config';
import { InquiryLink } from '../actions';
import { Reveal } from '../Reveal';

export function Contact() {
  const { email, phone } = config.contact;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">Let’s Create Something Remarkable.</h2>
          <p>Interested in advertising with Prestige Lookbook? We’d love to hear from you.</p>
          <div className="actions">
            <a className="btn btn-navy" href="#inquiry">Advertise With Us</a>
            <InquiryLink className="btn btn-line" interest="Something else">Send a Message</InquiryLink>
          </div>
          {(email || phone) && (
            <p className="contact-details">
              {email && <a className="text-link" href={`mailto:${email}`}>{email}</a>}
              {phone && <a className="text-link" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>}
            </p>
          )}
        </div>
        <Reveal className="contact-image">
          {/* Replaceable: cropped from the cover photograph */}
          <img
            src="/assets/img/facade-1220.webp"
            srcSet="/assets/img/facade-800.webp 800w, /assets/img/facade-1220.webp 1220w"
            sizes="(max-width: 860px) 100vw, 65vw"
            width={1220}
            height={562}
            loading="lazy"
            alt="Navy rooflines and softly lit windows of a limestone hotel at dusk"
          />
        </Reveal>
      </div>
    </section>
  );
}
