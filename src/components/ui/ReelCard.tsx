'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { reviewMedia, type Review } from '@/content/reviews';

interface ReelCardProps {
  review: Review;
  /** Live subscriber label, e.g. "2.9M subscribers" (falls back to review.audience) */
  audience: string;
}

/**
 * Vertical video review card.
 * - Shows a tiny poster; the ~5 s muted preview plays on hover (desktop) or when
 *   mostly visible (touch) — nothing heavy downloads until it is needed (D-012).
 * - Click opens a <dialog> with the full video and sound.
 */
export function ReelCard({ review, audience }: ReelCardProps) {
  const media = reviewMedia(review.id);
  const previewRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const video = previewRef.current;
    const card = cardRef.current;
    if (!video || !card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const play = () => void video.play().catch(() => {});
    const pause = () => video.pause();

    if (window.matchMedia('(hover: hover)').matches) {
      card.addEventListener('pointerenter', play);
      card.addEventListener('pointerleave', pause);
      return () => {
        card.removeEventListener('pointerenter', play);
        card.removeEventListener('pointerleave', pause);
      };
    }
    const io = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? play() : pause()), { threshold: 0.75 });
    io.observe(card);
    return () => io.disconnect();
  }, []);

  const openDialog = () => {
    previewRef.current?.pause();
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeDialog = () => dialogRef.current?.close();

  return (
    <>
      <button
        ref={cardRef}
        type="button"
        onClick={openDialog}
        aria-label={`Play ${review.name}'s video review`}
        className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[var(--radius-md)] bg-surface text-left"
      >
        <video
          ref={previewRef}
          src={media.preview}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" aria-hidden="true" />
        <span className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-black/45 text-white transition-[background-color,transform] duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-[#001018]">
          <Play size={16} fill="currentColor" aria-hidden="true" />
        </span>
        <span className="absolute inset-x-0 bottom-0 p-4 text-white">
          <span className="block text-base font-semibold leading-tight">{review.name}</span>
          <span className="mt-1 block text-xs text-white/70">{audience}</span>
          <span className="mt-3 inline-block rounded-full border border-white/25 px-2.5 py-1 text-[0.75rem] text-white/85">
            {review.serviceLabel}
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="video-dialog"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
        aria-label={`${review.name} — video review`}
      >
        <div className="relative">
          {open && (
            <video
              src={media.full}
              poster={media.poster}
              controls
              autoPlay
              playsInline
              className="aspect-[9/16] max-h-[82svh] w-full rounded-[var(--radius-md)] bg-black object-contain"
            />
          )}
          <div className="mt-3 flex items-center justify-between gap-4 text-sm">
            <span>
              <strong>{review.name}</strong> · {audience}
            </span>
            <a href={review.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Watch on YouTube
            </a>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close video"
            className="absolute -right-3 -top-3 inline-flex size-10 items-center justify-center rounded-full bg-white text-black shadow-lg"
          >
            <X size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
