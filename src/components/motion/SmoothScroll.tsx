'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect, useState } from 'react';

/**
 * Lenis smooth scrolling for mouse/trackpad users only (D-005).
 * Touch devices keep native scrolling; Lenis itself honours prefers-reduced-motion.
 */
export function SmoothScroll() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener('change', update);
    return () => fine.removeEventListener('change', update);
  }, []);

  if (!enabled) return null;
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.12,
        wheelMultiplier: 1,
        // No extra offset: Lenis already honours the CSS scroll-padding-top and scroll-margin, as native scrolling does
        anchors: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      }}
    >
      <LenisLoop />
    </ReactLenis>
  );
}

/**
 * Lenis's own loop runs requestAnimationFrame forever, which forces a rendering pass every frame even on an
 * idle page (20–40% of the main thread on desktop). This loop runs only after input or while Lenis is
 * scrolling, and stops after a short quiet spell.
 */
function LenisLoop() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const QUIET_FRAMES = 20;
    let raf = 0;
    let quiet = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      quiet = lenis.isScrolling ? 0 : quiet + 1;
      raf = quiet > QUIET_FRAMES ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      quiet = 0;
      if (raf) return;
      // Lenis eases by the time since its last frame; after an idle spell that gap is seconds long and the
      // next scroll would jump straight to its target. Resetting its clock first keeps the easing.
      lenis.raf(performance.now());
      raf = requestAnimationFrame(tick);
    };
    const inputs = ['wheel', 'pointerdown', 'keydown', 'touchstart'] as const;
    // Capture phase: runs before Lenis's own listeners, so the clock is reset before it starts easing
    inputs.forEach((type) => window.addEventListener(type, wake, { passive: true, capture: true }));
    const offScroll = lenis.on('scroll', wake);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      inputs.forEach((type) => window.removeEventListener(type, wake, { capture: true }));
      offScroll();
    };
  }, [lenis]);

  return null;
}
