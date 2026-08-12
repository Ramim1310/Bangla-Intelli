'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks which section id is currently in view for single-page nav highlighting.
 * Uses a top-biased IntersectionObserver so the active item follows scroll position.
 */
export function useScrollSpy(
  sectionIds: readonly string[],
  offsetPx = 96,
): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visible = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visible.set(id, entry);
          } else {
            visible.delete(id);
          }
        }

        if (visible.size === 0) return;

        // Prefer the section whose top edge is closest below the header offset
        let bestId = sectionIds[0] ?? '';
        let bestTop = Number.POSITIVE_INFINITY;

        for (const [id, entry] of visible) {
          const top = Math.abs(entry.boundingClientRect.top - offsetPx);
          if (top < bestTop) {
            bestTop = top;
            bestId = id;
          }
        }

        setActiveId(bestId);
      },
      {
        rootMargin: `-${offsetPx}px 0px -45% 0px`,
        threshold: [0, 0.1, 0.25, 0.5, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds, offsetPx]);

  return activeId;
}
