'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'lookbook', label: 'The Lookbook' },
  { id: 'advertise', label: 'Advertise' },
  { id: 'contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string>('top');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Header line, and the current section in the menu
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const line = window.innerHeight * 0.4;
      let id = 'top';
      for (const link of LINKS.slice(1)) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= line) id = link.id;
      }
      setCurrent(id);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={header} className={`site-header${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="wrap header-row">
        <a className="logo" href="#top" aria-label="Prestige Lookbook Magazine, home">
          <img src="/assets/img/logo-bronze.webp" width={900} height={136} alt="Prestige Lookbook Magazine" />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className="menu-lines" aria-hidden="true" />
        </button>
        <nav className={`site-nav${open ? ' open' : ''}`} id="site-nav" aria-label="Main">
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined} onClick={close}>
              {label}
            </a>
          ))}
          <a className="btn btn-navy btn-small" href="#inquiry" onClick={close}>Advertise With Us</a>
        </nav>
      </div>
    </header>
  );
}
