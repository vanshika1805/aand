import Link from 'next/link';
import type { PortfolioKindInfo } from '@/content/portfolio';
import { getService } from '@/content/services';
import { whatsappHref } from '@/content/site';
import { Illustration } from '@/components/illustrations/Illustration';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';

/**
 * Kinds of work we offer but have not published samples of yet: an honest "on request"
 * card each (D-010) — with the service illustration, a WhatsApp request and the service page.
 * As soon as images are added for a kind, it gets its own gallery section instead.
 */
export function SamplesOnRequest({ kinds, theme = 'sand' }: { kinds: PortfolioKindInfo[]; theme?: SectionTheme }) {
  if (kinds.length === 0) return null;
  return (
    <section id="more" className={`theme-${theme} section-y scroll-mt-24`}>
      <div className="wrap">
        <SectionHeading
          label="More of what we make"
          title="More work, *on request.*"
          intro="We also design and build the work below. Tell us what you are planning and we’ll send the samples closest to it."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {kinds.map((k, i) => {
            const service = getService(k.service);
            return (
              <li
                key={k.kind}
                id={k.id}
                className="card reveal flex scroll-mt-28 flex-col p-6"
                style={{ ['--d' as string]: `${i * 80}ms` }}
              >
                <div className="rounded-[var(--radius-sm)] bg-surface-2 p-4">
                  {service && <Illustration name={service.illustration} className="mx-auto h-36 w-full text-fg" />}
                </div>
                <h3 className="t-h3 mt-6">{k.label}</h3>
                <p className="mt-2 text-fg-2">{k.pitch}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                  <a
                    href={whatsappHref(`Hi! Could you share some ${k.label.toLowerCase()} samples?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="whatsapp_click"
                    className="btn btn-primary btn-sm"
                  >
                    Request samples
                  </a>
                  {k.kind === 'app' || k.kind === 'software' ? (
                    <Link href="/solutions" className="link-underline text-sm font-semibold">
                      Try live demos →
                    </Link>
                  ) : (
                    <Link href={`/services/${k.service}`} className="link-underline text-sm font-semibold">
                      Service details →
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
