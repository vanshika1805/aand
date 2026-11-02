import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { PostMeta } from '@/lib/blog';
import { cx, formatDate } from '@/lib/utils';

/** Typographic post card — no cover images needed (D-011). */
export function PostCard({ post, featured = false, className }: { post: PostMeta; featured?: boolean; className?: string }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cx(
        'spotlight card group flex h-full flex-col p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--line-strong)] md:p-9',
        featured && 'lg:p-12',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 text-sm text-fg-3">
        <span className="t-label text-accent-text">{post.category}</span>
        <span>{post.readingMinutes} min read</span>
      </div>
      <h3 className={cx('mt-8 font-[750] tracking-[-0.03em] group-hover:text-accent-text', featured ? 't-h2' : 't-h3')}>{post.title}</h3>
      {/* flex-1 lives on the wrapper so line-clamp keeps its 3-line height */}
      <div className="mt-4 flex-1">
        <p className={cx('text-fg-2', featured ? 't-lead max-w-3xl' : 'line-clamp-3')}>{post.description}</p>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-sm text-fg-3">
        <time dateTime={post.updated}>Updated {formatDate(post.updated)}</time>
        <ArrowUpRight size={18} className="text-fg-2 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
      </div>
    </Link>
  );
}
