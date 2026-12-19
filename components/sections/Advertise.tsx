import { InquiryLink } from '../actions';
import { Reveal } from '../Reveal';

const ADS = [
  { src: '/assets/img/ads/ad-vanguard-640.webp', alt: 'Sample real estate listing flyer for Vanguard Prestige Properties' },
  { src: '/assets/img/ads/ad-marivelle-640.webp', alt: 'Sample real estate listing flyer for Marivelle Realty' },
  { src: '/assets/img/ads/ad-oakpoint-640.webp', alt: 'Sample advertisement for Oakpoint Real Estate' },
  { src: '/assets/img/ads/ad-merritt-640.webp', alt: 'Sample real estate advertisement for Merritt House Realty' },
];

export function Advertise() {
  return (
    <section className="advertise" id="advertise" aria-labelledby="advertise-title">
      <div className="wrap">
        <div className="advertise-grid">
          <div className="advertise-copy">
            <h2 id="advertise-title">Your Brand Deserves to Be Seen Beautifully.</h2>
            <p>
              The Dallas–Fort Worth edition of Prestige Lookbook Homes is planned for direct mail every two months to
              20,000 verified residential addresses for homes valued at $1.5 million and above across the DFW Metroplex.
              Your full-page ad also appears in the digital edition on PrestigeLookbook.com, giving you a link to share
              with clients and sellers.
            </p>
            <div className="actions">
              <InquiryLink className="btn btn-navy" interest="Request pricing">Request Pricing</InquiryLink>
              <InquiryLink className="btn btn-line" interest="Reserve a spot">Reserve Your Spot</InquiryLink>
            </div>
          </div>
          <Reveal className="ad-stack">
            {ADS.map((ad) => (
              <div className="ad-card" key={ad.src}>
                <img src={ad.src} width={640} height={731} loading="lazy" alt={ad.alt} />
              </div>
            ))}
          </Reveal>
        </div>
        <ol className="steps">
          <li><h3>Explore</h3><p>Look through the magazine and its sample pages to see how businesses are presented.</p></li>
          <li><h3>Connect</h3><p>Tell us about your brand and request pricing for the space you have in mind.</p></li>
          <li><h3>Coordinate</h3><p>Work out the next steps directly with the Prestige Lookbook team.</p></li>
        </ol>
      </div>
    </section>
  );
}
