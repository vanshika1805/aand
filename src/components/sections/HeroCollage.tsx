import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { Play } from 'lucide-react';
import { reviews } from '@/content/reviews';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { PointerTilt } from '@/components/motion/PointerTilt';
import { cx } from '@/lib/utils';

interface PieceProps {
  /** left / top / width as % of the collage; z = depth in px (3-D parallax) */
  l: number;
  t: number;
  w: number;
  z: number;
  tilt: number;
  /** entrance delay (ms) */
  d: number;
  /** classes of the framed piece itself */
  frame: string;
  sticker?: string;
  stickerClass?: string;
  children: ReactNode;
}

function Piece({ l, t, w, z, tilt, d, frame, sticker, stickerClass, children }: PieceProps) {
  return (
    <div
      className="hc"
      style={{ '--l': `${l}%`, '--t': `${t}%`, '--w': `${w}%`, '--z': z, '--tilt': `${tilt}deg`, '--d': `${d}ms` } as CSSProperties}
    >
      <div className="hc-card relative">
        <div className={frame}>{children}</div>
        {sticker && <span className={cx('hc-sticker', stickerClass)}>{sticker}</span>}
      </div>
    </div>
  );
}

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-[0.9cqw] border-b border-line bg-surface px-[2cqw] py-[1.5cqw]">
      <span className="size-[1.4cqw] rounded-full bg-[#ff5f57]" />
      <span className="size-[1.4cqw] rounded-full bg-[#febc2e]" />
      <span className="size-[1.4cqw] rounded-full bg-[#28c840]" />
      <span className="ml-[1.6cqw] flex-1 truncate rounded-full bg-surface-2 px-[1.8cqw] py-[0.5cqw] text-[1.7cqw] text-fg-3">{url}</span>
    </div>
  );
}

const review = reviews.find((r) => r.id === 'tsg-daksh');

/**
 * Hero visual (D-036, D-047, D-048): a 3-D collage of real work — client websites (desktop and
 * phone), two sponsored campaigns and a creator we edit for — that tilts towards the pointer
 * and floats. Decorative: every piece is also on /portfolio.
 */
export function HeroCollage({ className }: { className?: string }) {
  return (
    <PointerTilt className={cx('collage', className)}>
      <div className="collage-stage" aria-hidden="true">
        {/* Daksh Healthcare — website (desktop; its phone view sits in front) */}
        <Piece
          l={0}
          t={21}
          w={63}
          z={0}
          tilt={-2}
          d={0}
          frame="theme-white overflow-hidden rounded-[2cqw] border border-line shadow-[var(--shadow-lg)]"
          sticker="Daksh Healthcare"
          stickerClass="-left-[1.5cqw] -top-[2.6cqw] -rotate-[5deg] theme-ink"
        >
          <BrowserBar url="dakshhealthcare.in" />
          <div className="relative aspect-[16/10]">
            <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover object-top" />
          </div>
        </Piece>

        {/* TecARC — website */}
        <Piece
          l={41}
          t={1}
          w={45}
          z={40}
          tilt={4}
          d={80}
          frame="theme-white overflow-hidden rounded-[2cqw] border border-line shadow-[var(--shadow-lg)]"
          sticker="TecARC · AI platform"
          stickerClass="-right-[1cqw] -top-[2.4cqw] rotate-[4deg] theme-white"
        >
          <BrowserBar url="tecarc.in" />
          <div className="relative aspect-[16/10]">
            <Image src="/media/sites/tecarc-desktop.webp" alt="" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover object-top" />
          </div>
        </Piece>

        {/* Samsung × Ausan Gaming — sponsored Reel */}
        <Piece
          l={77}
          t={15}
          w={22}
          z={70}
          tilt={6}
          d={140}
          frame="theme-ink relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-[2.2cqw] p-[2cqw] shadow-[0_40px_70px_-30px_rgb(14_14_18/0.6)]"
          sticker="Sponsored"
          stickerClass="-left-[2cqw] top-[18%] -rotate-[8deg] theme-accent"
        >
          <span className="absolute inset-0 bg-[radial-gradient(120%_70%_at_80%_0%,rgb(31_79_255/0.85),transparent_60%),radial-gradient(90%_60%_at_0%_100%,rgb(0_174_239/0.45),transparent_60%)]" />
          <span className="relative flex justify-end">
            <SocialIcon name="instagram" className="size-[2.8cqw] text-white" />
          </span>
          <span className="relative mx-auto inline-flex size-[8cqw] items-center justify-center rounded-full bg-white text-[#0e0e12]">
            <Play className="size-[3.6cqw] translate-x-[6%]" fill="currentColor" />
          </span>
          <span className="relative block text-white">
            <span className="block text-[1.9cqw] font-semibold text-white/75">Samsung</span>
            <span className="block text-[2.6cqw] font-[800] leading-tight tracking-[-0.02em]">Galaxy S25 Ultra</span>
            <span className="mt-[0.4cqw] block text-[1.7cqw] text-white/75">× Ausan Gaming</span>
          </span>
        </Piece>

        {/* Daksh Healthcare — the same site on a phone */}
        <Piece
          l={3}
          t={51}
          w={22}
          z={110}
          tilt={-7}
          d={200}
          frame="aspect-[9/19.5] rounded-[4cqw] bg-[#0e0e12] p-[1cqw] shadow-[var(--shadow-lg)]"
          sticker="Mobile view"
          stickerClass="-right-[4cqw] top-[12%] rotate-[6deg] theme-white"
        >
          <span className="relative block size-full overflow-hidden rounded-[3.2cqw] bg-white">
            <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="(min-width: 1024px) 11vw, 22vw" className="object-cover object-top" />
          </span>
        </Piece>

        {/* Epomaker × Dante Hindustani — sponsored YouTube Short (real thumbnail) */}
        <Piece
          l={38}
          t={62}
          w={21}
          z={150}
          tilt={4}
          d={260}
          frame="relative aspect-[9/16] overflow-hidden rounded-[2.2cqw] bg-[#0d0d11] shadow-[0_40px_70px_-30px_rgb(14_14_18/0.6)]"
          sticker="Sponsored · Epomaker"
          stickerClass="-left-[3cqw] top-[9%] -rotate-[6deg] theme-ink"
        >
          <Image src="/portfolio/youtube/WG2sA6-lWBw.webp" alt="" fill sizes="(min-width: 1024px) 10vw, 21vw" className="object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <span className="absolute bottom-[27%] right-[7%] inline-flex size-[5cqw] items-center justify-center rounded-full bg-[#ff0000] text-white">
            <Play className="size-[2.4cqw] translate-x-[6%]" fill="currentColor" />
          </span>
          <span className="absolute inset-x-[8%] bottom-[5%] text-white">
            <span className="block text-[2.1cqw] font-[750] leading-tight">Magcore 87 &amp; G84</span>
            <span className="block text-[1.7cqw] text-white/75">× Dante Hindustani</span>
          </span>
        </Piece>

        {/* TSG Daksh — a creator we edit for */}
        {review && (
          <Piece
            l={74}
            t={55}
            w={23}
            z={190}
            tilt={-4}
            d={320}
            frame="relative aspect-[9/16] overflow-hidden rounded-[2.2cqw] bg-[#0d0d11] shadow-[0_40px_70px_-30px_rgb(14_14_18/0.6)]"
            sticker={review.audience}
            stickerClass="-left-[3cqw] top-[10%] -rotate-[7deg] theme-accent"
          >
            <Image src={`/media/reviews/${review.id}.webp`} alt="" fill sizes="(min-width: 1024px) 11vw, 23vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute inset-x-[7%] bottom-[5%] text-white">
              <span className="block text-[2.2cqw] font-[750] leading-tight">{review.name}</span>
              <span className="block text-[1.7cqw] text-white/75">{review.serviceLabel}</span>
            </span>
          </Piece>
        )}
      </div>
    </PointerTilt>
  );
}
