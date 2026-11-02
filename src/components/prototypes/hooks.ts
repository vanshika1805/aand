'use client';

import { useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react';

/** True while the element is on screen (live demos only tick while someone can see them). */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = '80px'): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/** setInterval that runs only while `active` and the tab is visible. */
export function useInterval(callback: () => void, ms: number, active: boolean) {
  const tick = useEffectEvent(callback);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      if (!document.hidden) tick();
    }, ms);
    return () => window.clearInterval(id);
  }, [ms, active]);
}

/** A short status message for a demo (read out by screen readers through an aria-live region). */
export function useToast(duration = 2600): [string | null, (message: string) => void] {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const show = (text: string) => {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(null), duration);
  };
  return [message, show];
}

const inrFormat = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const inrFormat2 = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const numFormat = new Intl.NumberFormat('en-IN');

/** 125000 → "₹1,25,000" (sample amounts inside the prototypes) */
export function inr(value: number): string {
  return inrFormat.format(value);
}
/** 1250.5 → "₹1,250.50" */
export function inr2(value: number): string {
  return inrFormat2.format(value);
}
/** 125000 → "1,25,000" */
export function num(value: number): string {
  return numFormat.format(value);
}
