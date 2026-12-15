'use client';

import { useState } from 'react';
import { pageAlt, pageSrc, pageSrcSet } from '@/lib/magazine';

interface PageImageProps {
  page: number;
  /** Displayed width in CSS pixels, so the browser picks the right file. */
  width: number;
  /** Whether the page is close enough to load. Once loaded it stays loaded. */
  near: boolean;
  className: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

/** One magazine page: a small preview first, then the real image. */
export function PageImage({ page, width, near, className, onClick }: PageImageProps) {
  const [wanted, setWanted] = useState(near);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [wasNear, setWasNear] = useState(near);

  if (near !== wasNear) {
    setWasNear(near);
    if (near) {
      setWanted(true);
      if (state === 'failed') setState('loading'); // try again on the next visit
    }
  }

  const show = wanted && state !== 'failed';
  return (
    <div
      className={`${className}${show && state === 'loading' ? ' loading' : ''}`}
      style={wanted ? { backgroundImage: `url("${pageSrc(page, 'thumb')}")` } : undefined}
      onClick={onClick}
    >
      {show && (
        <img
          alt={pageAlt(page)}
          decoding="async"
          sizes={`${width}px`}
          srcSet={pageSrcSet(page)}
          src={pageSrc(page, '800')}
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
        />
      )}
    </div>
  );
}
