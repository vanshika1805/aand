'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

/** A link in the floating pill navigation; the current section is highlighted (D-046). */
export function NavLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={active ? 'page' : undefined} data-active={active ? '' : undefined} className={cx('nav-pill', className)}>
      {children}
    </Link>
  );
}
