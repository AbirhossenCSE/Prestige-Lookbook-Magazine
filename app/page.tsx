import { SiteProvider } from '@/components/SiteProvider';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { About } from '@/components/sections/About';
import { Advertise } from '@/components/sections/Advertise';
import { Contact } from '@/components/sections/Contact';
import { Gallery } from '@/components/sections/Gallery';
import { Hero } from '@/components/sections/Hero';
import { Inquiry } from '@/components/sections/Inquiry';
import { Lookbook } from '@/components/sections/Lookbook';
import { Subscribe } from '@/components/sections/Subscribe';

export default function HomePage() {
  return (
    <SiteProvider>
      <div id="top" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Lookbook />
        <Gallery />
        <Advertise />
        <Inquiry />
        <Subscribe />
        <Contact />
      </main>
      <SiteFooter />
    </SiteProvider>
  );
}
