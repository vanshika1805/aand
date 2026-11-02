import type { CSSProperties } from 'react';
import { reviews } from '@/content/reviews';
import type { ChannelStats } from '@/lib/youtube';
import { formatCompact, cx } from '@/lib/utils';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';
import { ReelCard } from '@/components/ui/ReelCard';
import { Motif } from '@/components/motion/Motif';

export function audienceLabel(audience: string, stats?: ChannelStats): string {
  return typeof stats?.subscribers === 'number' ? `${formatCompact(stats.subscribers)} subscribers` : audience;
}

/** Wall of creator video reviews — staggered columns on desktop, swipe row on mobile. */
export function ReviewsWall({
  channels,
  ids,
  title = 'Creators with millions of subscribers, *on camera.*',
  label = 'Reviews',
  intro = 'Unscripted video reviews from creators we edit and grow channels for. Hover or tap to preview — click for sound.',
  theme = 'white',
  id,
  layout = 'wall',
}: {
  channels: Record<string, ChannelStats>;
  ids?: string[];
  title?: string;
  label?: string;
  intro?: string;
  theme?: SectionTheme;
  id?: string;
  /** 'fan': on large screens the videos fan out like a hand of cards (D-046) */
  layout?: 'wall' | 'fan';
}) {
  const list = ids ? reviews.filter((r) => ids.includes(r.id)) : reviews;
  const audience = (r: (typeof reviews)[number]) => audienceLabel(r.audience, r.handle ? channels[r.handle] : undefined);
  return (
    <section id={id} className={cx(`theme-${theme}`, 'section-y relative scroll-mt-24')}>
      <Motif kind="bars" className="right-[clamp(1rem,4vw,3rem)] top-[clamp(5rem,11vw,10rem)] hidden h-14 w-20 md:block" />
      <div className="wrap">
        <SectionHeading
          label={label}
          title={title}
          intro={intro}
          doodle="underline"
        />
        {layout === 'fan' && (
          <ul className="fan relative mx-auto mt-20 hidden h-[31rem] max-w-6xl lg:block">
            {list.map((review, i) => {
              const offset = i - (list.length - 1) / 2;
              return (
                <li
                  key={review.id}
                  className="fan-card"
                  style={{ '--o': offset, '--dl': `${Math.abs(offset) * 70}ms`, zIndex: 10 - Math.abs(offset) } as CSSProperties}
                >
                  <div className="fan-phone">
                    <ReelCard review={review} audience={audience(review)} />
                  </div>
                  <span className="fan-sticker" data-v={i % 2}>
                    {audience(review)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <div
          className={cx(
            '-mx-[clamp(1rem,4vw,3rem)] mt-14 overflow-x-auto px-[clamp(1rem,4vw,3rem)] pb-4 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0',
            layout === 'fan' && 'lg:hidden',
          )}
        >
          <ul className="flex w-max snap-x snap-mandatory gap-4 md:grid md:w-auto md:grid-cols-4 lg:grid-cols-7">
            {list.map((review, i) => (
              <li
                key={review.id}
                className={cx('reveal w-[62vw] shrink-0 snap-center sm:w-[40vw] md:w-auto', i % 2 === 1 && 'md:mt-14')}
                style={{ ['--d' as string]: `${(i % 4) * 80}ms` }}
              >
                <ReelCard review={review} audience={audience(review)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
