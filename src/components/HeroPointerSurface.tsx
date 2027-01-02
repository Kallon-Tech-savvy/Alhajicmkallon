'use client';

import type { PointerEvent, ReactNode } from 'react';

// The only client-side part of the hero: mouse pointer position drives the CSS geometry parallax.
// Keeping it here lets Hero itself stay a server component.
export function HeroPointerSurface({
  className,
  children,
  'aria-labelledby': labelledBy,
}: {
  className: string;
  children: ReactNode;
  'aria-labelledby'?: string;
}) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--pointer-x', String(x));
    event.currentTarget.style.setProperty('--pointer-y', String(y));
  };

  const resetPointer = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--pointer-x', '0');
    event.currentTarget.style.setProperty('--pointer-y', '0');
  };

  return (
    <section
      className={className}
      aria-labelledby={labelledBy}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {children}
    </section>
  );
}
