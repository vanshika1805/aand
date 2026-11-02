import type { CSSProperties } from 'react';
import type { SponsoredGroup } from '@/lib/portfolio';
import { Rail } from './Rail';
import { VideoTile } from './VideoTile';

/**
 * One brand campaign's videos in a swipeable row. Vertical (Shorts/Reels) and horizontal
 * videos share the row height on large screens; horizontal ones shrink to the screen on phones.
 */
export function VideoRail({ group, className }: { group: SponsoredGroup; className?: string }) {
  return (
    <Rail label={`${group.client} videos`} className={className}>
      {group.videos.map((v, i) => (
        <li
          key={v.key}
          className={
            v.vertical
              ? 'reveal aspect-[9/16] h-[min(64svh,30rem)] shrink-0 snap-start'
              : 'reveal aspect-video w-[min(85vw,calc(min(64svh,30rem)*16/9))] shrink-0 snap-start self-center'
          }
          style={{ '--d': `${i * 70}ms` } as CSSProperties}
        >
          <VideoTile {...v} client={group.client} accent={group.accent} />
        </li>
      ))}
    </Rail>
  );
}
