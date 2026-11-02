'use client';

import { useEffect } from 'react';

/**
 * One observer for the whole site (D-004, D-027):
 * - Content is fully visible in the HTML. Only after this runs do we enable the
 *   hide-until-revealed styles (html.js), and only for elements that are still
 *   below the fold — so nothing ever disappears, no-JS visitors and crawlers see
 *   everything, and the first paint is real content (good LCP).
 * - `.reveal` / `.split` / `.draw` (doodles) / `.fan` (reel fan) elements get `data-in` when they
 *   enter the viewport (once).
 * - `.ill` SVG illustrations, `[data-loop]` blocks, label dots (`.eyebrow-dot`) and demo "live" dots
 *   (`.ui-live`) get `data-playing` only while visible, so their CSS loops don't burn CPU off-screen.
 *   Illustrations also rest (`data-rested`) a few seconds after coming into view.
 * - `.spotlight` cards receive the pointer position as --mx/--my for the glow effect.
 * New elements (client navigation, filters) are picked up by a MutationObserver.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window)) return;

    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', '');
            reveal.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );

    // Illustrations play for a few seconds each time they come into view, then rest (WCAG 2.2.2: automatic
    // motion stops within five seconds; their SVG animations also cost main-thread time every frame)
    const REST_AFTER_MS = 5000;
    const restTimers = new Map<Element, number>();
    const loops = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          window.clearTimeout(restTimers.get(el));
          if (entry.isIntersecting) {
            el.setAttribute('data-playing', '');
            el.removeAttribute('data-rested');
            if (el.classList.contains('ill')) {
              restTimers.set(
                el,
                window.setTimeout(() => {
                  el.removeAttribute('data-playing');
                  el.setAttribute('data-rested', '');
                }, REST_AFTER_MS),
              );
            }
          } else el.removeAttribute('data-playing');
        }
      },
      { rootMargin: '120px' },
    );

    const revealSeen = new WeakSet<Element>();
    const loopSeen = new WeakSet<Element>();

    const scan = (initial = false) => {
      document.querySelectorAll('.reveal:not([data-in]), .split:not([data-in]), .draw:not([data-in]), .fan:not([data-in])').forEach((el) => {
        if (revealSeen.has(el)) return;
        revealSeen.add(el);
        // Already on screen when we start: keep it visible, no animation.
        if (initial && inView(el)) el.setAttribute('data-in', '');
        else reveal.observe(el);
      });
      document.querySelectorAll('.ill, [data-loop], .eyebrow-dot, .ui-live').forEach((el) => {
        if (!loopSeen.has(el)) {
          loopSeen.add(el);
          loops.observe(el);
        }
      });
    };

    scan(true);
    // Enable hide-until-revealed styles only now, after on-screen content is marked.
    root.classList.add('js');

    let queued = false;
    const mutations = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    const onPointerMove = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest?.('.spotlight') as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      target.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      reveal.disconnect();
      loops.disconnect();
      restTimers.forEach((t) => window.clearTimeout(t));
      mutations.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return null;
}
