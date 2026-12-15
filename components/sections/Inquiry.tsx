import { InquiryForm } from '../forms/InquiryForm';

export function Inquiry() {
  return (
    <section className="inquiry" id="inquiry" aria-labelledby="inquiry-title">
      <div className="wrap">
        <div className="inquiry-panel">
          <div className="inquiry-image">
            {/* Replaceable: photography cropped from page 26 of the magazine */}
            <img
              src="/assets/img/entrance-920.webp"
              srcSet="/assets/img/entrance-600.webp 600w, /assets/img/entrance-920.webp 920w"
              sizes="(max-width: 860px) 100vw, 45vw"
              width={920}
              height={1230}
              loading="lazy"
              alt="Arched double doors set in a limestone entrance"
            />
          </div>
          <div className="inquiry-body">
            <h2 id="inquiry-title">Let’s Feature Your Business</h2>
            <p className="inquiry-intro">Tell us a little about your business, and we’ll be in touch to discuss advertising opportunities.</p>
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
