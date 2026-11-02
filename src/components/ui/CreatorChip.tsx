import { channelUrl, type Creator } from '@/content/creators';
import type { ChannelStats } from '@/lib/youtube';
import { formatCompact } from '@/lib/utils';
import { Avatar } from './Avatar';

/** Pill with avatar, name, niche and live subscriber count (when available). */
export function CreatorChip({ creator, stats }: { creator: Creator; stats?: ChannelStats }) {
  return (
    <a
      href={channelUrl(creator.handle)}
      target="_blank"
      rel="noopener noreferrer"
      className="mx-2 flex shrink-0 items-center gap-3 rounded-full border border-line bg-surface py-2 pl-2 pr-5 transition-colors hover:border-accent"
    >
      <Avatar name={creator.name} src={stats?.avatar} size={44} />
      <span className="flex flex-col leading-tight">
        <span className="whitespace-nowrap font-semibold">{creator.name}</span>
        <span className="whitespace-nowrap text-xs text-fg-3">
          {creator.niche}
          {typeof stats?.subscribers === 'number' ? ` · ${formatCompact(stats.subscribers)} subscribers` : ''}
        </span>
      </span>
    </a>
  );
}
