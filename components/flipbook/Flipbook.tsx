'use client';

/*
 * Prestige Lookbook flipbook, adapted from the client's
 * Prestige_Flipbook_SingleFile.html: same page order, page turn, spreads, swipe,
 * thumbnails, keyboard control and #p12 deep links.
 *
 * The viewer always lives in one <dialog>. In the page it is open and
 * non-modal; expanding it calls showModal(), so nothing is rebuilt or reloaded.
 */

import {
  useCallback, useEffect, useLayoutEffect, useRef, useState,
  type CSSProperties, type KeyboardEvent, type MouseEvent, type TouchEvent,
} from 'react';
import { PAGE_COUNT, PAGE_RATIO, pageName, pageSrcSet } from '@/lib/magazine';
import { useSite, type OpenReader } from '../SiteProvider';
import { Leaf } from './Leaf';
import { PageImage } from './PageImage';
import { Thumbnails } from './Thumbnails';

const LEAVES = PAGE_COUNT / 2;
type Mode = 'book' | 'single';
type Direction = 1 | -1;

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const leavesTurned = (page: number) => Math.floor(page / 2);
const cleanUrl = () => window.location.pathname + window.location.search;

function step(page: number, direction: Direction, mode: Mode): number {
  if (mode === 'single') return clamp(page + direction, 1, PAGE_COUNT);
  const turned = clamp(leavesTurned(page) + direction, 0, LEAVES);
  return turned === 0 ? 1 : 2 * turned;
}

export function Flipbook() {
  const { openReaderRef } = useSite();
  const slot = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewer = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState<{ page: number; direction: Direction | 0 }>({ page: 1, direction: 0 });
  const [mode, setMode] = useState<Mode>('book');
  const [width, setWidth] = useState(300);
  const [started, setStarted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showThumbs, setShowThumbs] = useState(false);

  const expandedRef = useRef(false);
  const nativeFull = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const returnTo = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const { page, direction } = position;
  const turned = leavesTurned(page);

  /* ---------- turning ---------- */

  const goTo = useCallback((next: number) => {
    setPosition((now) => (next === now.page ? now : { page: next, direction: next > now.page ? 1 : -1 }));
  }, []);

  const turn = useCallback((by: Direction) => {
    setPosition((now) => {
      const next = step(now.page, by, mode);
      return next === now.page ? now : { page: next, direction: by };
    });
  }, [mode]);

  /* ---------- sizing ---------- */

  const layout = useCallback(() => {
    const el = viewer.current;
    if (!el || !slot.current) return;
    const full = expandedRef.current;
    const W = full ? window.innerWidth : slot.current.clientWidth;
    const vh = window.innerHeight;
    const single = W < 760 || W < vh * 0.9;
    setMode(single ? 'single' : 'book');
    // Measure in the mode being sized for; React then renders the same class.
    el.classList.toggle('single', single);

    let roomW: number;
    let roomH: number;
    if (full) {
      // Measure what the bars take and give the rest to the pages.
      let used = 0;
      for (const bar of el.querySelectorAll<HTMLElement>(':scope > .v-top, :scope > .v-status, :scope > .v-tools, :scope > .v-thumbs')) {
        const s = getComputedStyle(bar);
        if (bar.offsetHeight) used += bar.offsetHeight + parseFloat(s.marginTop) + parseFloat(s.marginBottom);
      }
      roomH = vh - used - 14;
      roomW = W - (single ? 24 : 170);
    } else {
      roomH = single ? vh * 0.7 : clamp(vh * 0.62, 360, 820);
      roomW = W - (single ? 40 : 190);
    }
    const height = Math.max(120, Math.min(roomH, (roomW / (single ? 1 : 2)) * PAGE_RATIO));
    setWidth(Math.floor(height / PAGE_RATIO));
  }, []);

  useLayoutEffect(layout, [layout, expanded, showThumbs]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(layout, 120);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [layout]);

  /* ---------- loading: nothing until the book is near the screen ---------- */

  useEffect(() => {
    if (!slot.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((x) => x.isIntersecting)) return;
        setStarted(true);
        io.disconnect();
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(slot.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || mode !== 'single') return;
    for (const n of [page + 1, page - 1]) {
      if (n < 1 || n > PAGE_COUNT) continue;
      const ahead = new Image();
      ahead.sizes = `${width}px`;
      ahead.srcset = pageSrcSet(n);
    }
  }, [started, mode, page, width]);

  /* ---------- full-window reader ---------- */

  const openReader = useCallback<OpenReader>(({ page: at, fullscreen, from }) => {
    setStarted(true);
    if (at) goTo(clamp(at, 1, PAGE_COUNT));
    if (!expandedRef.current && dialog.current && slot.current) {
      opener.current = from ?? null;
      returnTo.current = window.scrollY;
      // Drop any #section first, so closing doesn't jump back to that anchor.
      if (window.location.hash) window.history.replaceState(null, '', cleanUrl());
      window.history.pushState({ reader: true }, '', cleanUrl());
      expandedRef.current = true;
      setExpanded(true);
      slot.current.style.minHeight = `${slot.current.offsetHeight}px`; // hold the book's place in the page
      document.documentElement.style.overflow = 'hidden';
      dialog.current.close();
      dialog.current.showModal();
      viewer.current?.focus({ preventScroll: true });
    }
    // Phones without this API keep the window-filling reader.
    if (fullscreen) viewer.current?.requestFullscreen?.().catch(() => {});
  }, [goTo]);

  const hideReader = useCallback(() => {
    if (!expandedRef.current || !dialog.current) return;
    expandedRef.current = false;
    nativeFull.current = false;
    if (document.fullscreenElement) void document.exitFullscreen();
    dialog.current.close();
    dialog.current.setAttribute('open', '');
    document.documentElement.style.overflow = '';
    setExpanded(false);
    // After the browser finishes its own history handling, put the visitor's place back.
    setTimeout(() => {
      if (slot.current) slot.current.style.minHeight = '';
      window.scrollTo({ top: returnTo.current, behavior: 'instant' });
      opener.current?.focus({ preventScroll: true });
    }, 0);
  }, []);

  // Closing goes through history, so the phone's Back button also closes the reader.
  const requestClose = useCallback(() => {
    if (expandedRef.current) window.history.back();
  }, []);

  useEffect(() => {
    openReaderRef.current = openReader;
    return () => { openReaderRef.current = null; };
  }, [openReader, openReaderRef]);

  useEffect(() => {
    if (expanded) window.history.replaceState({ reader: true }, '', `#p${page}`);
  }, [expanded, page]);

  useEffect(() => {
    const openFromHash = () => {
      const match = /^#p(\d+)$/.exec(window.location.hash);
      if (match) openReader({ page: Number(match[1]) });
    };
    const onPopState = () => {
      const state = window.history.state as { reader?: boolean } | null;
      if (expandedRef.current && !state?.reader) hideReader();
      else if (!expandedRef.current) openFromHash();
    };
    const onFullscreen = () => {
      if (document.fullscreenElement) nativeFull.current = true;
      else if (nativeFull.current) {
        nativeFull.current = false;
        requestClose();
      }
      setTimeout(layout, 60);
    };
    // Next's router takes over the history API just after mount; wait for it.
    const timer = setTimeout(openFromHash, 0);
    window.addEventListener('popstate', onPopState);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('fullscreenchange', onFullscreen);
    };
  }, [openReader, hideReader, requestClose, layout]);

  /* ---------- controls ---------- */

  function onKeyDown(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') turn(1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') turn(-1);
    else if (e.key === 'Home') goTo(1);
    else if (e.key === 'End') goTo(PAGE_COUNT);
    else return;
    e.preventDefault();
  }

  function onTouchStart(e: TouchEvent) {
    const t = e.touches[0];
    touch.current = e.touches.length === 1 && t ? { x: t.clientX, y: t.clientY } : null;
  }

  function onTouchEnd(e: TouchEvent) {
    const start = touch.current;
    const end = e.changedTouches[0];
    touch.current = null;
    if (!start || !end) return;
    if ((window.visualViewport?.scale ?? 1) > 1.05) return; // panning a zoomed page
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
  }

  function onSingleClick(e: MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    turn(e.clientX - box.left < box.width / 2 ? -1 : 1);
  }

  /* ---------- what is showing ---------- */

  const isBook = mode === 'book';
  const atStart = isBook ? turned === 0 : page === 1;
  const atEnd = isBook ? turned === LEAVES : page === PAGE_COUNT;
  const shown = isBook && !atStart && !atEnd ? [2 * turned, 2 * turned + 1] : [atStart ? 1 : page];
  const label = atStart ? 'Cover'
    : atEnd ? 'Back cover'
    : shown.length === 2 ? `Pages ${shown[0]}–${shown[1]} of ${PAGE_COUNT}`
    : `Page ${page} of ${PAGE_COUNT}`;
  const names = [...new Set(shown.map(pageName))].join('  /  ');
  const near = (n: number) => started && isBook && n >= 2 * turned - 1 && n <= 2 * turned + 3;

  const size = { '--pw': `${width}px`, '--ph': `${Math.floor(width * PAGE_RATIO)}px` } as CSSProperties;
  const viewerClass = `viewer${isBook ? '' : ' single'}${expanded ? ' expanded' : ''}`;
  const bookClass = `v-book${atStart ? ' front' : ''}${atEnd ? ' back' : ''}`;
  const singleClass = `v-single${direction === 1 ? ' turn-next' : direction === -1 ? ' turn-prev' : ''}`;

  return (
    <div className="viewer-slot" ref={slot}>
      <dialog
        ref={dialog}
        open
        className="reader"
        role={expanded ? undefined : 'presentation'}
        aria-label={expanded ? 'Prestige Lookbook reader' : undefined}
        onCancel={(e) => {
          e.preventDefault();
          requestClose();
        }}
      >
        <div
          ref={viewer}
          id="viewer"
          className={viewerClass}
          style={size}
          role="region"
          aria-label="Prestige Lookbook, digital magazine"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <div className="v-top">
            <img src="/assets/img/logo-ivory.webp" width={900} height={136} alt="Prestige Lookbook Magazine" loading="lazy" />
            <button type="button" className="v-close" onClick={requestClose}>Close <span aria-hidden="true">&times;</span></button>
          </div>

          <button type="button" className="v-nav v-prev" aria-label="Previous page" disabled={atStart} onClick={() => turn(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>
          </button>

          <div className="v-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className={bookClass}>
              {Array.from({ length: LEAVES }, (_, i) => (
                <Leaf
                  key={i}
                  index={i}
                  flipped={i < turned}
                  nearFront={near(2 * i + 1)}
                  nearBack={near(2 * i + 2)}
                  width={width}
                  onTurn={turn}
                />
              ))}
            </div>
            {!isBook && (
              <PageImage key={page} page={page} width={width} near={started} className={singleClass} onClick={onSingleClick} />
            )}
          </div>

          <button type="button" className="v-nav v-next" aria-label="Next page" disabled={atEnd} onClick={() => turn(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
          </button>

          <div className="v-status" aria-live="polite"><strong>{label}</strong><span>{names}</span></div>

          <div className="v-tools">
            <button type="button" onClick={() => goTo(1)}>Cover</button>
            <button type="button" aria-expanded={showThumbs} onClick={() => setShowThumbs((v) => !v)}>All pages</button>
            <button
              type="button"
              onClick={(e) => {
                if (document.fullscreenElement) requestClose();
                else openReader({ fullscreen: true, from: e.currentTarget });
              }}
            >
              Full screen
            </button>
          </div>

          {showThumbs && <Thumbnails shown={shown} onPick={goTo} />}
        </div>
      </dialog>
    </div>
  );
}
