import { pageSrc, pageSrcSet } from '@/lib/magazine';
import { InquiryLink } from '../actions';
import { Reveal } from '../Reveal';

export function Advertise() {
  return (
    <section className="advertise" id="advertise" aria-labelledby="advertise-title">
      <div className="wrap">
        <div className="advertise-head">
          <h2 id="advertise-title">Your Brand Deserves to Be Seen Beautifully.</h2>
          <div>
            <p>
              Introduce your business through thoughtfully designed advertising in Prestige Lookbook. Explore the
              possibilities and connect with us to discuss your advertising needs.
            </p>
            <InquiryLink className="btn btn-navy" interest="Request pricing">Request Pricing</InquiryLink>
          </div>
        </div>
        <Reveal className="open-spread">
          <div className="os-page">
            <img
              src={pageSrc(14, '800')}
              srcSet={pageSrcSet(14)}
              sizes="(max-width: 700px) 92vw, 40vw"
              width={1400}
              height={1600}
              loading="lazy"
              alt="Sample advertisement for Arden & Loom Drapery & Interiors"
            />
          </div>
          <div className="os-page os-blank">
            <div className="os-frame">
              <p className="os-line">Your business, on a page of its own.</p>
              <InquiryLink className="btn btn-line" interest="Reserve a spot">Reserve Your Spot</InquiryLink>
            </div>
          </div>
        </Reveal>
        <ol className="steps">
          <li><h3>Explore</h3><p>Browse the magazine and its advertising samples to see how a page can look.</p></li>
          <li><h3>Contact us</h3><p>Tell us about your brand and request pricing.</p></li>
          <li><h3>Coordinate</h3><p>Work through the next steps with the Prestige Lookbook team.</p></li>
        </ol>
      </div>
    </section>
  );
}
