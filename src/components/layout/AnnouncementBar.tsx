import type { ReactNode } from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { site } from '@/content/site';
import { Marquee } from '@/components/motion/Marquee';
import { SocialIcon } from '@/components/ui/SocialIcon';

type Item = (typeof site.announcement.items)[number];

/** Instagram pink and WhatsApp green read at 14 px on the dark bar; the AI line keeps the accent. */
const icons = {
  sparkles: <Sparkles size={14} className="text-accent" aria-hidden="true" />,
  instagram: <SocialIcon name="instagram" size={14} className="text-[#ff5c93]" />,
  whatsapp: <SocialIcon name="whatsapp" size={14} className="text-[#25d366]" />,
} satisfies Record<Item['icon'], ReactNode>;

function Message({ item, hidden }: { item: Item; hidden: boolean }) {
  const body = (
    <>
      {icons[item.icon]}
      <span>{item.text}</span>
      <span className="font-semibold text-accent group-hover:underline">{item.cta} →</span>
    </>
  );
  const cls = 'group flex items-center gap-3 py-2.5';
  return (
    <span className="flex items-center gap-3 px-8 text-fg-2" aria-hidden={hidden || undefined}>
      {item.href.startsWith('/') ? (
        <Link prefetch={false} href={item.href} className={cls} tabIndex={hidden ? -1 : undefined}>
          {body}
        </Link>
      ) : (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls} tabIndex={hidden ? -1 : undefined}>
          {body}
        </a>
      )}
      <span className="pl-5 text-fg-3" aria-hidden="true">
        ✦
      </span>
    </span>
  );
}

/** Thin promo bar (config: site.announcement): its messages scroll in a loop, each with its own link (D-071). */
export function AnnouncementBar() {
  const { enabled, items: all } = site.announcement;
  const items = all.filter((item) => item.href);
  if (!enabled || items.length === 0) return null;
  // Each copy of the loop must cover a wide screen (~360 characters ≈ 2,700 px, for 2560 px screens), and the
  // speed stays as it was with one message (one message repeated 3 times in 30 s, ~60 px/s).
  const chars = items.reduce((n, item) => n + item.text.length + item.cta.length + 16, 0);
  const repeats = Math.max(2, Math.ceil(360 / chars));
  return (
    <div className="theme-ink relative z-[51] border-b border-line bg-ink text-sm">
      <Marquee duration={Math.round((repeats * chars) / 8)} pauseOnHover className="marquee-eager">
        {(copy) =>
          Array.from({ length: repeats }).flatMap((_, r) =>
            items.map((item, i) => <Message key={`${r}-${i}`} item={item} hidden={copy > 0 || r > 0} />),
          )
        }
      </Marquee>
    </div>
  );
}
