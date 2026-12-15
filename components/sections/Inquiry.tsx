import { InquiryForm } from '../forms/InquiryForm';

export function Inquiry() {
  return (
    <section className="inquiry" id="inquiry" aria-labelledby="inquiry-title">
      <div className="wrap inquiry-grid">
        <div className="inquiry-intro">
          <h2 id="inquiry-title">Let’s Feature Your Business</h2>
          <p>Tell us a little about your business, and we’ll be in touch to discuss advertising opportunities.</p>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
