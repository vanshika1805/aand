import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { site } from '@/content/site';
import { Marquee } from '@/components/motion/Marquee';

/** Thin promo bar (config: site.announcement). */
export function AnnouncementBar() {
  const a = site.announcement;
  if (!a.enabled) return null;
  return (
    <div className="theme-ink relative z-[51] border-b border-line bg-ink text-sm">
      <Link prefetch={false} href={a.href} className="group block py-2.5">
        <Marquee duration={30} pauseOnHover className="marquee-eager">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="flex items-center gap-3 px-8 text-fg-2" aria-hidden={i > 0}>
              <Sparkles size={14} className="text-accent" aria-hidden="true" />
              <span>{a.text}</span>
              <span className="font-semibold text-accent group-hover:underline">{a.cta} →</span>
              <span className="pl-5 text-fg-3" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </Link>
    </div>
  );
}
