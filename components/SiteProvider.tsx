'use client';

import { createContext, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';

export const INTERESTS = [
  'Request pricing',
  'Reserve a spot',
  'Learn about advertising options',
  'Something else',
] as const;
export type Interest = (typeof INTERESTS)[number] | '';

export interface OpenReaderOptions {
  /** Magazine page to open at; leave out to stay on the current one. */
  page?: number;
  /** Also ask the browser for true full screen. */
  fullscreen?: boolean;
  /** The control that gets focus back when the reader closes. */
  from?: HTMLElement;
}
export type OpenReader = (options: OpenReaderOptions) => void;

interface SiteContextValue {
  /** Filled in by the flipbook. */
  openReaderRef: RefObject<OpenReader | null>;
  openReader: OpenReader;
  interest: Interest;
  setInterest: (interest: Interest) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

/** Connects buttons around the page to the flipbook and the inquiry form. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const openReaderRef = useRef<OpenReader | null>(null);
  const [interest, setInterest] = useState<Interest>('');
  const value = useMemo<SiteContextValue>(
    () => ({
      openReaderRef,
      openReader: (options) => openReaderRef.current?.(options),
      interest,
      setInterest,
    }),
    [interest],
  );
  return <SiteContext value={value}>{children}</SiteContext>;
}

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext);
  if (!value) throw new Error('useSite must be used inside <SiteProvider>');
  return value;
}
