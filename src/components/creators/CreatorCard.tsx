import { ArrowUpRight } from 'lucide-react';
import { channelUrl, type Creator } from '@/content/creators';
import type { ChannelStats } from '@/lib/youtube';
import { cx, formatCompact } from '@/lib/utils';
import { Avatar } from '@/components/ui/Avatar';

export function CreatorCard({ creator, stats, large = false }: { creator: Creator; stats?: ChannelStats; large?: boolean }) {
  return (
    <a
      href={channelUrl(creator.handle)}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        'spotlight card group flex h-full flex-col gap-5 p-5 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--line-strong)]',
        large && 'md:p-7',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <Avatar
          name={creator.name}
          src={stats?.avatar}
          size={large ? 84 : 60}
          className="transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
        />
        <span className="inline-flex size-9 items-center justify-center rounded-full border border-line text-fg-2 transition-colors group-hover:border-accent group-hover:text-accent">
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
      <div className="mt-auto">
        <p className={cx('font-semibold leading-tight tracking-[-0.02em]', large ? 'text-2xl' : 'text-lg')}>{creator.name}</p>
        <p className="mt-1 text-sm text-fg-3">{creator.handle}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="chip py-1">{creator.niche}</span>
          {typeof stats?.subscribers === 'number' && (
            <span className="font-semibold text-fg">{formatCompact(stats.subscribers)} subscribers</span>
          )}
        </div>
      </div>
    </a>
  );
}
