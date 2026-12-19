import { InquiryForm } from '../forms/InquiryForm';

export function Inquiry() {
  return (
    <section className="inquiry" id="inquiry" aria-labelledby="inquiry-title">
      <div className="wrap">
        <div className="inquiry-panel">
          <div className="inquiry-side">
            <h2 id="inquiry-title">Let’s Feature Your Business</h2>
            <p className="inquiry-intro">Tell us a little about your business, and we’ll be in touch to discuss advertising opportunities.</p>
            <div className="inquiry-image">
              {/* Replaceable: interior photograph supplied for this section */}
              <img
                src="/assets/img/inquiry-interior-888.webp"
                width={888}
                height={378}
                loading="lazy"
                alt="A formal living room with navy sofas, white tulips on a coffee table and a lit fireplace"
              />
            </div>
          </div>
          <div className="inquiry-body">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
