'use client';

import Link from 'next/link';
import { useLenis } from 'lenis/react';
import { useEffect, useState, type CSSProperties } from 'react';
import { mainNav, site, whatsappHref } from '@/content/site';
import { SocialIcon } from '@/components/ui/SocialIcon';

interface MenuCategory {
  slug: string;
  name: string;
  services: { slug: string; name: string }[];
}

/**
 * Full-screen mobile menu that opens with a circular "zoom" reveal from the button.
 * The panel is only mounted after the first interaction with the button, so ~70 links
 * are not part of every page's initial DOM and hydration (links remain in the footer).
 */
export function MobileMenu({ categories, solutionLinks }: { categories: MenuCategory[]; solutionLinks: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lenis = useLenis();
  const prepare = () => setMounted(true);
  const toggle = () => {
    if (!mounted) {
      setMounted(true);
      // Let the closed panel paint once so the reveal transition can run.
      requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
      return;
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open, lenis]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={toggle}
        onPointerEnter={prepare}
        onFocus={prepare}
        onTouchStart={prepare}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="relative z-[61] inline-flex size-11 items-center justify-center rounded-full border border-line"
      >
        <span className="relative block h-3 w-5" aria-hidden="true">
          <span
            className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-500 ${open ? 'translate-y-[5px] rotate-45' : ''}`}
          />
          <span
            className={`absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-transform duration-500 ${open ? '-translate-y-[5.5px] -rotate-45' : ''}`}
          />
        </span>
      </button>

      {mounted && (
      <div
        id="mobile-menu"
        className="mobile-menu theme-light fixed inset-0 z-[60] overflow-y-auto"
        data-open={open}
        data-lenis-prevent=""
        aria-hidden={!open}
        inert={!open}
      >
        <div className="wrap flex min-h-full flex-col pb-10 pt-24">
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {mainNav.map((item, i) => (
                <li key={item.href} className="mm-item" style={{ '--i': i } as CSSProperties}>
                  <Link href={item.href} onClick={close} className="t-h2 block py-1.5 hover:text-accent-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mm-item mt-10 grid grid-cols-2 gap-6" style={{ '--i': mainNav.length } as CSSProperties}>
            {categories.map((cat) => (
              <div key={cat.slug}>
                <Link prefetch={false} href={`/services/${cat.slug}`} onClick={close} className="t-label text-accent-text">
                  {cat.name}
                </Link>
                <ul className="mt-3 space-y-2 text-sm text-fg-2">
                  {cat.services.map((s) => (
                    <li key={s.slug}>
                      <Link prefetch={false} href={`/services/${s.slug}`} onClick={close} className="hover:text-fg">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mm-item mt-10" style={{ '--i': mainNav.length + 1 } as CSSProperties}>
            <Link prefetch={false} href="/solutions" onClick={close} className="t-label text-accent-text">
              Solutions
            </Link>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">
              {solutionLinks.map((l) => (
                <li key={l.href}>
                  <Link prefetch={false} href={l.href} onClick={close} className="chip hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mm-item mt-auto pt-10" style={{ '--i': mainNav.length + 2 } as CSSProperties}>
            <div className="flex flex-wrap gap-3">
              <Link href="/order-service" onClick={close} className="btn btn-primary">
                Start a project
              </Link>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" data-track="whatsapp_click">
                <SocialIcon name="whatsapp" /> WhatsApp
              </a>
            </div>
            <p className="mt-6 text-sm text-fg-3">
              <a href={`mailto:${site.email}`} className="hover:text-fg">
                {site.email}
              </a>
              <span className="mx-2">·</span>
              <a href={site.phoneHref} className="hover:text-fg">
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
