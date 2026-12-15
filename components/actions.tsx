'use client';

import type { ReactNode } from 'react';
import { useSite, type Interest } from './SiteProvider';
import { useReveal } from './Reveal';

/** Link to the inquiry form that also pre-selects an advertising interest. */
export function InquiryLink({ interest, className, children }: {
  interest: Interest;
  className?: string;
  children: ReactNode;
}) {
  const { setInterest } = useSite();
  return (
    <a className={className} href="#inquiry" onClick={() => setInterest(interest)}>{children}</a>
  );
}

/** Button that opens the magazine at a given page. */
export function OpenPageButton({ page, className, label, children }: {
  page: number;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  const { openReader } = useSite();
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      data-open-page={page}
      onClick={(e) => openReader({ page, from: e.currentTarget })}
    >
      {children}
    </button>
  );
}

/** Gallery sample: an OpenPageButton that fades in as it scrolls into view. */
export function GallerySample({ page, className = '', children }: {
  page: number;
  className?: string;
  children: ReactNode;
}) {
  const { openReader } = useSite();
  const { ref, shown } = useReveal<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      className={`g ${className} reveal${shown ? ' in' : ''}`}
      data-open-page={page}
      onClick={(e) => openReader({ page, from: e.currentTarget })}
    >
      {children}
    </button>
  );
}

export function FullscreenButton({ children }: { children: ReactNode }) {
  const { openReader } = useSite();
  return (
    <button
      type="button"
      className="btn btn-gold"
      onClick={(e) => openReader({ fullscreen: true, from: e.currentTarget })}
    >
      {children}
    </button>
  );
}
