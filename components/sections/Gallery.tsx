import { pageSrc, pageSrcSet } from '@/lib/magazine';
import { GallerySample } from '../actions';

interface Sample {
  page: number;
  category: string;
  name: string;
  alt: string;
  className?: string;
  /** Set for samples shown large enough to need the full-size image. */
  sizes?: string;
}

const SAMPLES: Sample[] = [
  {
    page: 2,
    category: 'Fine dining',
    name: 'Kisara Sushi & Bar',
    alt: 'Kisara Sushi & Bar advertisement: sushi on dark slate above two dining room photographs',
    className: 'g-dining',
  },
  {
    page: 15,
    category: 'Jewelry',
    name: 'Ellison & Co. Fine Jewelers',
    alt: 'Ellison & Co. Fine Jewelers advertisement: diamond necklace, ring and earrings in a boutique',
    className: 'g-large',
    sizes: '(max-width: 700px) 100vw, 48vw',
  },
  {
    page: 3,
    category: 'Hospitality',
    name: 'The Willowbrook Hotel',
    alt: 'The Willowbrook Hotel advertisement: exterior, lounge, suite and dining room',
  },
  {
    page: 4,
    category: 'Private aviation',
    name: 'Crescent Aviation',
    alt: 'Crescent Aviation advertisement: a couple walking from a private jet',
  },
  {
    page: 31,
    category: 'Interiors',
    name: 'Tabriz & Thread',
    alt: 'Tabriz & Thread Fine Rugs advertisement: hand-knotted rugs in an arched showroom',
  },
  {
    page: 30,
    category: 'Lifestyle',
    name: 'Villa Bellavigna',
    alt: 'Villa Bellavigna wine house advertisement: three glasses and a bottle on a wooden bar',
  },
];

function SampleImage({ page, alt, sizes }: Pick<Sample, 'page' | 'alt' | 'sizes'>) {
  return (
    <img
      src={pageSrc(page, '800')}
      srcSet={sizes ? pageSrcSet(page) : undefined}
      sizes={sizes}
      width={800}
      height={914}
      loading="lazy"
      alt={alt}
    />
  );
}

const SPREAD_SIZES = '(max-width: 700px) 50vw, 33vw';

export function Gallery() {
  return (
    <section className="glimpse" id="glimpse" aria-labelledby="glimpse-title">
      <div className="wrap">
        <div className="glimpse-head">
          <h2 id="glimpse-title">A Glimpse Inside</h2>
          <p className="deck">Explore the art of presentation through selected pages from Prestige Lookbook.</p>
        </div>
        <div className="gallery">
          <GallerySample page={6} className="g-spread">
            <span className="g-img g-two">
              <SampleImage page={6} sizes={SPREAD_SIZES} alt="Alden & Co. real estate advertisement, left page: limestone estate at dusk" />
              <SampleImage page={7} sizes={SPREAD_SIZES} alt="Alden & Co. real estate advertisement, right page: interior photographs and property details" />
            </span>
            <span className="g-cap"><em>Real estate</em> Alden &amp; Co., across two pages</span>
          </GallerySample>
          {SAMPLES.map(({ page, category, name, alt, className, sizes }) => (
            <GallerySample key={page} page={page} className={className}>
              <span className="g-img"><SampleImage page={page} alt={alt} sizes={sizes} /></span>
              <span className="g-cap"><em>{category}</em> {name}</span>
            </GallerySample>
          ))}
        </div>
        <p className="gallery-more"><a className="text-link" href="#lookbook">View the Full Lookbook</a></p>
      </div>
    </section>
  );
}
