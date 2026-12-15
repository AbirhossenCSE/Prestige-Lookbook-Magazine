import { config } from '@/lib/config';
import { InquiryLink } from '../actions';

export function Contact() {
  const { email, phone } = config.contact;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-copy">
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
      <div className="roofline" aria-hidden="true">
        {/* Replaceable: cropped from the cover photograph */}
        <img
          src="/assets/img/roofline-1400.webp"
          srcSet="/assets/img/roofline-800.webp 800w, /assets/img/roofline-1400.webp 1400w"
          sizes="100vw"
          width={1400}
          height={500}
          loading="lazy"
          alt=""
        />
      </div>
    </section>
  );
}
