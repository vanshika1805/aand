'use client';

import { useEffect } from 'react';

/** Matches --intro-delay in globals.css: above-the-fold entrances wait this long for the cards to fall. */
const INTRO_DELAY = 3000;
/** The intro's own last animations: its natural end, or the quick fade after a skip. */
const ENDINGS = new Set(['intro-end', 'intro-skip']);

/** CSS entrance animations that use --intro-delay (split-now, fade-now, hero collage). */
const ENTRANCES = new Set(['rise-in', 'fade-up', 'hc-in', 'pf-fan-in', 'doodle-draw']);
const entrances = () =>
  document.getAnimations().filter((a): a is CSSAnimation => a instanceof CSSAnimation && ENTRANCES.has(a.animationName));

/**
 * Ends the intro (D-034, D-039): hides it when the last card has fallen and fast-forwards
 * it on the first click, tap or key. `intro-seen` (which removes the entrance delay) is only
 * added once those entrances have finished, so nothing on the page jumps.
 */
export function IntroSkip() {
  useEffect(() => {
    const html = document.documentElement;
    const intro = document.getElementById('intro');
    if (!intro || html.classList.contains('intro-seen')) return;

    const skip = () => {
      intro.classList.add('intro-skip');
      // Bring the page's entrance forward so it plays as the intro fades.
      for (const a of entrances()) {
        if (Number(a.currentTime ?? 0) < INTRO_DELAY - 300) a.currentTime = INTRO_DELAY - 300;
      }
    };
    const detach = () => {
      intro.removeEventListener('animationend', onEnd);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
    const finish = () => {
      detach();
      intro.classList.add('intro-done');
      void Promise.allSettled(entrances().map((a) => a.finished)).then(() => html.classList.add('intro-seen'));
    };
    function onEnd(event: AnimationEvent) {
      // Ignore the cards' and the backdrop's own animations — only the intro's ending counts.
      if (event.target === intro && !event.pseudoElement && ENDINGS.has(event.animationName)) finish();
    }

    // The intro may already have ended before this script loaded (slow connection).
    if (getComputedStyle(intro).visibility === 'hidden') {
      finish();
      return;
    }
    intro.addEventListener('animationend', onEnd);
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    return detach;
  }, []);

  return null;
}
