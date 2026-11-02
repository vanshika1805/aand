'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { whatsappHref } from '@/content/site';
import { SocialIcon } from '@/components/ui/SocialIcon';

/**
 * Floating WhatsApp button — the lowest-friction way to reach us (high intent in India).
 * Appears after a little scrolling; the prefilled message names the page the visitor is on.
 */
export function WhatsAppFab() {
  const pathname = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (ref.current) ref.current.dataset.visible = String(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const message = `Hi Arcade Alliance! I'm on your website (${pathname}) and would like to discuss a project.`;

  return (
    <a
      ref={ref}
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-track="whatsapp_click"
      data-visible="false"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-0 overflow-hidden rounded-full bg-[#25D366] pl-4 pr-4 text-[#062b16] shadow-[0_10px_40px_-10px_rgba(37,211,102,0.6)] transition-[transform,opacity,gap,padding] duration-500 ease-[cubic-bezier(.16,1,.3,1)] data-[visible=false]:pointer-events-none data-[visible=false]:translate-y-24 data-[visible=false]:opacity-0 hover:gap-2 hover:pr-5 md:bottom-7 md:right-7"
    >
      <SocialIcon name="whatsapp" size={24} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 group-hover:max-w-40">
        Chat with us
      </span>
    </a>
  );
}
