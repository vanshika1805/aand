import { cx, initials } from '@/lib/utils';

/**
 * Creator avatar: the live YouTube photo when available, otherwise an SVG
 * monogram (no external placeholder service — the old site used ui-avatars.com).
 */
export function Avatar({ name, src, size = 56, className }: { name: string; src?: string | null; size?: number; className?: string }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- YouTube CDN images are already optimised
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={cx('shrink-0 rounded-full bg-surface-2 object-cover', className)}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cx('shrink-0 rounded-full', className)}
    >
      <circle cx="32" cy="32" r="31.5" fill="var(--surface-2)" stroke="var(--line-strong)" />
      <text
        x="32"
        y="33"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="22"
        fontWeight="700"
        fill="var(--fg)"
        style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}
      >
        {initials(name)}
      </text>
    </svg>
  );
}
