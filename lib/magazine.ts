/*
 * The current edition. New edition: replace source/pages, run `npm run images`,
 * and update PAGES. The number of pages must be even.
 */
export const PAGES: readonly string[] = [
  'Cover',
  'Kisara Sushi & Bar',
  'The Willowbrook Hotel',
  'Crescent Aviation',
  'Maison Elara Med Spa',
  'Alden & Co. Private Real Estate',
  'Alden & Co. Private Real Estate',
  'Parkview Institute of Plastic Surgery',
  'Halverson Prime Steakhouse',
  'Lumière House Lighting & Design',
  'The Ellington Assisted Living',
  'Vantage Men’s Health',
  'Avenridge Estate Landscapes',
  'Arden & Loom Drapery & Interiors',
  'Ellison & Co. Fine Jewelers',
  'Say It With Roses',
  'Medicos Family Practice',
  'Pawshire Mobile Dog Grooming',
  'Northpoint Orthodontics & Smile Studio',
  'Aldermere University',
  'Bluewaters Pool Services',
  'Clearhaven Junk Removal',
  'Premier Limousine Service',
  'Parkstone Urgent Care',
  'Canopy & Crown Tree Specialists',
  'Atelier Portes Bespoke French Doors',
  'Willow & Paw Veterinary Clinic',
  'St. Matthew Christian Academy',
  'Crestwell Custom Homes',
  'Villa Bellavigna',
  'Tabriz & Thread Fine Rugs',
  'Westmere Home Remodeling',
  'Solenne Outdoor Living',
  'Havenwell Home Healthcare',
  'Serrelle Weightloss & Wellness',
  'Elmwood Luxury Leasing',
];

export const PAGE_COUNT = PAGES.length;
/** Pages that form one continuous image, so they get no fold shadow. */
export const CONTINUOUS_SPREAD: readonly number[] = [6, 7];
/** Height over width of a 10.5 x 12 inch page. */
export const PAGE_RATIO = 12 / 10.5;

type PageSize = 'full' | '800' | 'thumb';

export function pageSrc(page: number, size: PageSize = 'full'): string {
  const suffix = size === 'full' ? '' : `-${size}`;
  return `/assets/pages/${String(page).padStart(2, '0')}${suffix}.webp`;
}

export function pageSrcSet(page: number): string {
  return `${pageSrc(page, '800')} 800w, ${pageSrc(page)} 1400w`;
}

export function pageName(page: number): string {
  return page === 1 ? 'Prestige Lookbook Magazine' : (PAGES[page - 1] ?? '');
}

export function pageAlt(page: number): string {
  return page === 1 ? 'Magazine cover' : `Page ${page}: ${pageName(page)} advertisement`;
}
