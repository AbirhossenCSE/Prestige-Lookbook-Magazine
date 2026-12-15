'use client';

import { useLayoutEffect, useRef } from 'react';
import { PAGES, pageSrc } from '@/lib/magazine';

export function Thumbnails({ shown, onPick }: { shown: number[]; onPick: (page: number) => void }) {
  const strip = useRef<HTMLDivElement>(null);
  const first = shown[0];

  // Keep the current page centered without moving the page itself.
  useLayoutEffect(() => {
    const el = strip.current;
    const current = el?.querySelector<HTMLElement>('[aria-current]');
    if (el && current) {
      el.scrollLeft = current.offsetLeft - el.offsetLeft - el.clientWidth / 2 + current.offsetWidth / 2;
    }
  }, [first]);

  return (
    <div className="v-thumbs" ref={strip}>
      {PAGES.map((name, i) => {
        const page = i + 1;
        return (
          <button
            key={page}
            type="button"
            aria-label={page === 1 ? 'Cover' : `Page ${page}, ${name}`}
            aria-current={shown.includes(page) ? 'true' : undefined}
            onClick={() => onPick(page)}
          >
            <img src={pageSrc(page, 'thumb')} width={176} height={201} loading="lazy" alt="" />
          </button>
        );
      })}
    </div>
  );
}
