'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Lightbox } from './Lightbox';

interface ImageTileProps {
  src: string;
  title: string;
  client?: string;
  /** Frame shape: 16:9 (thumbnails) or square (branding) */
  shape: 'video' | 'square';
  sizes: string;
}

/** A piece of visual work that zooms on hover and opens full size in a lightbox. */
export function ImageTile({ src, title, client, shape, sizes }: ImageTileProps) {
  const [open, setOpen] = useState(false);
  return (
    <figure>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${title} full size`}
        className={cx(
          'group relative block w-full overflow-hidden rounded-[var(--radius-md)] border border-line bg-surface-2 shadow-[var(--shadow-sm)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lg)]',
          shape === 'video' ? 'aspect-video' : 'aspect-square',
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute right-3 top-3 inline-flex size-9 scale-75 items-center justify-center rounded-full bg-white/90 text-[#0e0e12] opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-100 group-hover:opacity-100">
          <Maximize2 size={15} aria-hidden="true" />
        </span>
      </button>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm">
        <span className="font-semibold">{title}</span>
        {client && <span className="text-fg-3">{client}</span>}
      </figcaption>
      <Lightbox open={open} onClose={() => setOpen(false)} label={title} maxWidth="min(94vw, 1400px)">
        {/* eslint-disable-next-line @next/next/no-img-element -- full-size original, loaded only when opened */}
        <img src={src} alt={title} className="max-h-[86svh] w-auto rounded-[var(--radius-md)] bg-black object-contain" />
      </Lightbox>
    </figure>
  );
}
