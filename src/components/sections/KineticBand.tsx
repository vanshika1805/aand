import { Fragment } from 'react';
import { Marquee } from '@/components/motion/Marquee';

const words = ['Websites', 'Mobile apps', 'AI agents', 'Sponsored videos', 'Thumbnails', 'Video editing', 'Branding', 'Software', 'Creator campaigns'];

function Ribbon({ offset }: { offset: number }) {
  // Rotate the list so the two ribbons never show the same word at the crossing.
  const list = [...words.slice(offset), ...words.slice(0, offset)];
  return (
    <span className="flex items-center">
      {list.map((w, i) => (
        <Fragment key={w}>
          {/* bg-bg repeats the ribbon colour behind each word so contrast checkers read it correctly */}
          <span className={i % 2 ? 't-serif bg-bg px-6 md:px-9' : 'bg-bg px-6 font-[800] tracking-[-0.045em] [font-stretch:110%] md:px-9'}>{w}</span>
          <span className="kb-star" />
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Kinetic type (D-040): two ribbons of everything we make cross like an X and run in
 * opposite directions, speeding up with scroll. Decorative — the services are listed
 * properly in the next section — so the whole band is hidden from assistive tech.
 */
export function KineticBand() {
  return (
    <div aria-hidden="true" className="kinetic-band theme-light relative overflow-clip py-[clamp(4.5rem,9vw,8rem)]">
      <div className="kb-ribbon theme-ink -rotate-[4deg]">
        <Marquee duration={44} boost>
          <Ribbon offset={0} />
        </Marquee>
      </div>
      <div className="kb-ribbon theme-accent rotate-[3deg]">
        <Marquee duration={52} direction="right" boost>
          <Ribbon offset={4} />
        </Marquee>
      </div>
    </div>
  );
}
