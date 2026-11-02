import type { ReactNode } from 'react';
import { BatteryFull, Lock, Signal, Wifi } from 'lucide-react';
import { cx } from '@/lib/utils';

/**
 * Device frames for the live prototypes (D-050). Each frame body is a CSS container, so the
 * prototype inside lays itself out by the frame's width (Tailwind `@md:` …), not the viewport's.
 */

/** A desktop window: a browser (with an address) or a desktop app (with a title). */
export function WindowFrame({
  address,
  title,
  children,
  className,
  bodyClassName,
}: {
  address?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={cx('overflow-clip rounded-[var(--radius-md)] border border-line bg-surface shadow-[var(--shadow-lg)]', className)}>
      <div className="flex items-center gap-2 border-b border-line bg-surface-2/70 px-4 py-2.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        {address ? (
          <span className="ml-3 flex min-w-0 max-w-md flex-1 items-center gap-1.5 truncate rounded-full bg-surface px-3 py-1 text-[0.7rem] text-fg-3">
            <Lock size={11} className="shrink-0" />
            <span className="truncate">{address}</span>
          </span>
        ) : (
          <span className="ml-3 truncate text-xs font-semibold text-fg-3">{title}</span>
        )}
      </div>
      <div className={cx('@container relative', bodyClassName)}>{children}</div>
    </div>
  );
}

/** A phone with a status bar. The screen is light unless `dark` is set. */
export function PhoneShell({ children, className, dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={cx('relative mx-auto w-full max-w-[20rem] shrink-0 rounded-[2.6rem] bg-[#0e0e12] p-2 shadow-[var(--shadow-lg)]', className)}>
      <div
        className={cx(
          '@container relative flex aspect-[9/18.5] flex-col overflow-hidden rounded-[2.15rem]',
          dark ? 'bg-[#0b0b10] text-white' : 'bg-white text-[#0e0e12]',
        )}
      >
        <div className="relative flex h-9 shrink-0 items-center justify-between px-6 text-[0.7rem] font-semibold" aria-hidden="true">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-5 w-[5.5rem] -translate-x-1/2 rounded-full bg-[#0e0e12]" />
          <span className="flex items-center gap-1">
            <Signal size={12} />
            <Wifi size={12} />
            <BatteryFull size={14} />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** A landscape tablet (kitchen display, reception counter). */
export function TabletShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('relative w-full rounded-[1.6rem] bg-[#0e0e12] p-2.5 shadow-[var(--shadow-lg)]', className)}>
      <div className="@container relative overflow-hidden rounded-[1.1rem] bg-[#111117] text-white">{children}</div>
    </div>
  );
}
