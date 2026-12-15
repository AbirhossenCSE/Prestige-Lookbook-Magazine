'use client';

import { memo, useLayoutEffect, useRef } from 'react';
import { CONTINUOUS_SPREAD, PAGE_COUNT } from '@/lib/magazine';
import { PageImage } from './PageImage';

const LEAVES = PAGE_COUNT / 2;
const TURN_MS = 900;
/** The easing in flipbook.css brings the leaf upright at about 300ms. */
const UPRIGHT_MS = 300;

interface LeafProps {
  index: number;
  flipped: boolean;
  nearFront: boolean;
  nearBack: boolean;
  width: number;
  onTurn: (direction: 1 | -1) => void;
}

const restingZ = (index: number, flipped: boolean) => (flipped ? index + 1 : LEAVES - index);

function faceClass(page: number, side: 'fore' | 'rear') {
  const plain = CONTINUOUS_SPREAD.includes(page) || page === 1 || page === PAGE_COUNT;
  return `face ${side}${plain ? ' plain' : ''}`;
}

/** One sheet of paper: an odd page on the front, the next even page on the back. */
export const Leaf = memo(function Leaf({ index, flipped, nearFront, nearBack, width, onTurn }: LeafProps) {
  const ref = useRef<HTMLDivElement>(null);
  const before = useRef(flipped);

  // While turning, a leaf stays above every resting leaf: its old place in the
  // stack until it is upright, then its new one.
  useLayoutEffect(() => {
    const leaf = ref.current;
    if (!leaf) return;
    const rest = restingZ(index, flipped);
    if (before.current === flipped) {
      leaf.style.zIndex = String(rest);
      return;
    }
    leaf.style.zIndex = String(100 + restingZ(index, before.current));
    before.current = flipped;
    const upright = setTimeout(() => { leaf.style.zIndex = String(100 + rest); }, UPRIGHT_MS);
    const landed = setTimeout(() => { leaf.style.zIndex = String(rest); }, TURN_MS);
    return () => {
      clearTimeout(upright);
      clearTimeout(landed);
    };
  }, [index, flipped]);

  const front = 2 * index + 1;
  const back = front + 1;
  return (
    <div
      ref={ref}
      className={`leaf${flipped ? ' flipped' : ''}`}
      style={{ zIndex: LEAVES - index }}
      onClick={() => onTurn(flipped ? -1 : 1)}
    >
      <PageImage page={front} width={width} near={nearFront} className={faceClass(front, 'fore')} />
      <PageImage page={back} width={width} near={nearBack} className={faceClass(back, 'rear')} />
    </div>
  );
});
