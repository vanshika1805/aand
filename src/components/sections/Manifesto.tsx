import type { CSSProperties } from 'react';
import { creators } from '@/content/creators';
import type { ChannelStats } from '@/lib/youtube';
import { ScrubText } from '@/components/motion/ScrubText';
import { Motif } from '@/components/motion/Motif';

/* ─── Living chips (D-063): tiny pictures inside the highlight pills ─────── */
function Faces({ faces }: { faces: { name: string; src: string | null }[] }) {
  return (
    <span className="lg lg-faces" aria-hidden="true">
      {faces.map((f, i) =>
        f.src ? (
          // eslint-disable-next-line @next/next/no-img-element -- YouTube CDN avatars, already small
          <img key={f.name} src={f.src} alt="" width={48} height={48} loading="lazy" decoding="async" referrerPolicy="no-referrer" style={{ '--k': i } as CSSProperties} />
        ) : (
          <span key={f.name} className="lg-initial" style={{ '--k': i } as CSSProperties}>
            {f.name.charAt(0)}
          </span>
        ),
      )}
    </span>
  );
}

function glyphs(faces: { name: string; src: string | null }[]) {
  return {
    websites: (
      <span className="lg lg-browser" aria-hidden="true">
        <span className="lg-page" />
      </span>
    ),
    apps: (
      <span className="lg lg-phone" aria-hidden="true">
        <span className="lg-tap" />
      </span>
    ),
    AI: (
      <svg className="lg lg-spark" viewBox="0 0 28 24" aria-hidden="true">
        <path d="M11 2c.9 5.6 3.4 8.1 9 9-5.6.9-8.1 3.4-9 9-.9-5.6-3.4-8.1-9-9 5.6-.9 8.1-3.4 9-9Z" />
        <path className="lg-spark-sm" d="M23 1.5c.4 2.3 1.4 3.3 3.7 3.7-2.3.4-3.3 1.4-3.7 3.7-.4-2.3-1.4-3.3-3.7-3.7 2.3-.4 3.3-1.4 3.7-3.7Z" />
      </svg>
    ),
    video: (
      <span className="lg lg-play" aria-hidden="true">
        <span className="lg-bar" />
      </span>
    ),
    creator: <Faces faces={faces} />,
  };
}

export function Manifesto({ channels = {} }: { channels?: Record<string, ChannelStats> }) {
  // Three creators from the network, biggest first; monograms when the YouTube API is not configured.
  const faces = [...creators]
    .sort((a, b) => (channels[b.handle]?.subscribers ?? 0) - (channels[a.handle]?.subscribers ?? 0))
    .slice(0, 3)
    .map((c) => ({ name: c.name, src: channels[c.handle]?.avatar ?? null }));

  return (
    <section className="theme-light section-y relative overflow-clip">
      <Motif kind="orbit" className="right-[-7rem] top-1/2 hidden size-[26rem] -translate-y-1/2 xl:block" />
      <div className="wrap relative">
        <p className="t-label reveal mb-8 flex items-center gap-3 text-fg-3">
          <span className="eyebrow-dot" aria-hidden="true" />
          What we do
        </p>
        <ScrubText
          className="t-h2 max-w-6xl"
          text="We build the product, make the content and plug it into an audience of millions — #websites, #apps, #AI, #video and #creator campaigns from one team in India, so you never need *three* *agencies* again."
          glyphs={glyphs(faces)}
        />
      </div>
    </section>
  );
}
