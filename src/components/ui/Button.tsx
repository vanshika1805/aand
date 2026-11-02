import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  arrow?: boolean;
  className?: string;
  /** Data attribute used by analytics (e.g. "whatsapp_click") */
  track?: string;
  ariaLabel?: string;
}

/** Pill button. Internal links use next/link; external, mailto, tel and wa.me use <a>. */
export function Button({ href, children, variant = 'primary', size = 'md', arrow = true, className, track, ariaLabel }: ButtonProps) {
  const classes = cx('btn', variant === 'primary' ? 'btn-primary' : 'btn-secondary', size === 'sm' && 'btn-sm', className);
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRight size={size === 'sm' ? 16 : 18} strokeWidth={2} />
        </span>
      )}
    </>
  );

  const isExternal = /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        data-track={track}
        aria-label={ariaLabel}
        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} data-track={track} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
