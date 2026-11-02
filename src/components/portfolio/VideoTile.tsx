'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { cx } from '@/lib/utils';
import { Lightbox } from './Lightbox';

export interface VideoTileProps {
  title: string;
  creator: string;
  client: string;
  platform: 'YouTube' | 'Instagram';
  format: string;
  date: string;
  vertical: boolean;
  url: string;
  youtubeId?: string;
  /** Self-hosted thumbnail; without one the tile is a typographic poster in the brand colour */
  cover?: string;
  accent: string;
  className?: string;
}

/**
 * One sponsored video: real thumbnail (or a branded poster), platform, creator.
 * YouTube plays in a lightbox (the iframe loads only on click); Instagram opens on Instagram.
 */
export function VideoTile({ title, creator, client, platform, format, date, vertical, url, youtubeId, cover, accent, className }: VideoTileProps) {
  const [open, setOpen] = useState(false);

  const body = (
    <>
      {cover ? (
        <Image
          src={cover}
          alt=""
          fill
          sizes={vertical ? '(min-width: 1024px) 260px, 62vw' : '(min-width: 1024px) 760px, 90vw'}
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
          style={{
            background:
              'radial-gradient(90% 60% at 50% 0%, color-mix(in oklab, var(--brand) 70%, transparent), transparent 75%), radial-gradient(70% 50% at 100% 100%, color-mix(in oklab, var(--brand) 35%, transparent), transparent 70%)',
          }}
        />
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

      <span className="relative flex items-center justify-between text-xs text-white/85">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1">
          <SocialIcon name={platform === 'YouTube' ? 'youtube' : 'instagram'} size={13} /> {format}
        </span>
        <span>{date}</span>
      </span>

      {/* Without a thumbnail the title is the poster; the brand is named by the section above */}
      {!cover && (
        <span className="relative mt-6 block text-[clamp(1.6rem,2.3vw,2.1rem)] font-[850] leading-[0.92] tracking-[-0.05em] [font-stretch:108%]">
          {title}
        </span>
      )}

      <span className="relative mt-auto flex items-end justify-between gap-3">
        <span>
          {cover && <span className="block text-lg font-[750] leading-tight tracking-[-0.02em]">{title}</span>}
          <span className="mt-1 block text-sm text-white/75">by {creator}</span>
        </span>
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0e0e12] transition-[transform,background-color] duration-500 group-hover:scale-110 group-hover:bg-accent">
          {youtubeId ? <Play size={17} fill="currentColor" aria-hidden="true" /> : <ArrowUpRight size={19} aria-hidden="true" />}
        </span>
      </span>
    </>
  );

  // Size comes from the parent (rail item), so vertical and horizontal videos can share a row.
  const cls = cx(
    'group relative flex size-full flex-col overflow-hidden rounded-[var(--radius-md)] bg-[#0d0d11] p-4 text-left text-white shadow-[var(--shadow-md)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5',
    className,
  );
  const style = { '--brand': accent } as CSSProperties;

  if (!youtubeId) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cls} style={style} aria-label={`${client}: ${title} by ${creator} — watch on ${platform}`}>
        {body}
      </a>
    );
  }

  return (
    <>
      <button type="button" className={cls} style={style} onClick={() => setOpen(true)} aria-label={`Play ${client}: ${title} by ${creator}`}>
        {body}
      </button>
      <Lightbox open={open} onClose={() => setOpen(false)} label={`${title} — ${creator}`} maxWidth={vertical ? 'min(92vw, 420px)' : 'min(92vw, 1040px)'}>
        <div className={vertical ? 'aspect-[9/16] max-h-[84svh] w-[min(92vw,420px)]' : 'aspect-video w-[min(92vw,1040px)]'}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={`${title} by ${creator}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="size-full rounded-[var(--radius-md)] bg-black"
          />
        </div>
      </Lightbox>
    </>
  );
}
