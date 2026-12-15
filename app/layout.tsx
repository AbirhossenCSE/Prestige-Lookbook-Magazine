import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import '@/styles/site.css';
import '@/styles/flipbook.css';

const caslon = localFont({
  src: './fonts/libre-caslon-condensed-latin-wght-normal.woff2',
  weight: '400 700',
  variable: '--font-caslon',
});
const montserrat = localFont({
  src: './fonts/montserrat-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-montserrat',
});
const crimson = localFont({
  src: './fonts/crimson-pro-latin-wght-italic.woff2',
  weight: '200 900',
  style: 'italic',
  variable: '--font-crimson',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://prestigelookbook.com'),
  title: 'Prestige Lookbook Magazine | Highland Park, Preston Hollow, University Park',
  description:
    'Prestige Lookbook is a luxury coffee-table magazine presenting businesses, spaces and experiences across Highland Park, Preston Hollow and University Park. Read the digital Lookbook or request advertising information.',
  openGraph: {
    type: 'website',
    siteName: 'Prestige Lookbook Magazine',
    title: 'Prestige Lookbook Magazine',
    description: 'A world of refined living, beautifully presented. Turn the pages of the digital Lookbook.',
    images: [{ url: '/assets/img/share.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  // Turn on once the site is live on this domain:
  // alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#fdeadc',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${caslon.variable} ${montserrat.variable} ${crimson.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
