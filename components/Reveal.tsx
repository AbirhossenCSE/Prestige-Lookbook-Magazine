'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** True once the element has scrolled into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

export function Reveal({ className, children }: { className: string; children: ReactNode }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`${className} reveal${shown ? ' in' : ''}`}>{children}</div>;
}
