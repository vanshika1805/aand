import Link from 'next/link';
import { site, whatsappHref } from '@/content/site';
import { categories, servicesIn } from '@/content/services';
import { Marquee } from '@/components/motion/Marquee';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { LogoMark } from './Logo';
import { ConsentSettingsButton } from './ConsentBanner';

const company = [
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'Locations', href: '/locations' },
  { label: 'Creators', href: '/creators' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Careers', href: '/apply-freelancer' },
  { label: 'Join as creator', href: '/join-creator' },
];

/** The most-searched free tools, one per big market (D-087) — linked from every page. */
const freeTools = [
  { label: 'VAT calculator', href: '/tools/vat-calculator' },
  { label: 'UK salary calculator', href: '/tools/uk-salary-calculator' },
  { label: 'Paycheck calculator', href: '/tools/paycheck-calculator' },
  { label: 'Canada sales tax', href: '/tools/canada-sales-tax-calculator' },
  { label: 'UAE gratuity calculator', href: '/tools/uae-gratuity-calculator' },
  { label: 'Invoice generator', href: '/tools/invoice-generator' },
  { label: 'GST invoice maker', href: '/tools/gst-invoice-generator' },
  { label: 'All free tools', href: '/tools' },
];

/** Footer: giant CTA marquee, every service link (internal linking for SEO), contact, wordmark. */
export function Footer() {
  return (
    <footer className="theme-sand relative overflow-hidden border-t border-line">
      {/* Footer links don't prefetch: reaching the footer would otherwise download ~40 pages at once */}
      {/* Big CTA */}
      <Link prefetch={false} href="/order-service" className="group block border-b border-line py-10 md:py-14">
        <Marquee duration={22} boost>
          {Array.from({ length: 2 }).map((_, i) => (
            <span
              key={i}
              aria-hidden={i > 0}
              className="t-display flex items-center gap-10 pr-10 transition-colors group-hover:text-accent-text"
            >
              <span>Let’s build something</span>
              <span className="t-serif text-accent-text group-hover:text-fg">loud</span>
              <LogoMark className="h-[0.6em] w-auto" />
            </span>
          ))}
        </Marquee>
      </Link>

      <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_3fr]">
        <div className="max-w-sm">
          <p className="text-2xl font-semibold leading-snug tracking-[-0.02em]">
            Websites, apps & AI — amplified by creators. From Lucknow to the world.
          </p>
          <div className="mt-8 space-y-2 text-fg-2">
            <p>
              <a href={`mailto:${site.email}`} className="link-underline -my-1 inline-block bg-origin-content py-1 hover:text-fg" data-track="email_click">
                {site.email}
              </a>
            </p>
            <p>
              <a href={site.phoneHref} className="link-underline -my-1 inline-block bg-origin-content py-1 hover:text-fg" data-track="phone_click">
                {site.phone}
              </a>
            </p>
            <p>
              {site.address.locality}, {site.address.region}, {site.address.country}
            </p>
            <p>
              <a
                href={site.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline -my-1 inline-block bg-origin-content py-1 hover:text-fg"
                data-track="google_business_click"
              >
                Find us on Google
              </a>
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              data-track="whatsapp_click"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent-text"
            >
              <SocialIcon name="whatsapp" />
            </a>
            {site.socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-accent hover:text-accent-text"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 xl:grid-cols-5">
          {categories.map((cat) => (
            <div key={cat.slug}>
              <h2 className="t-label text-fg-3">
                <Link prefetch={false} href={`/services/${cat.slug}`} className="-my-2 inline-block py-2 hover:text-accent-text">
                  {cat.name}
                </Link>
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] text-fg-2">
                {servicesIn(cat.slug).map((s) => (
                  <li key={s.slug}>
                    <Link prefetch={false} href={`/services/${s.slug}`} className="-my-1 inline-block py-1 hover:text-fg">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="t-label text-fg-3">Company</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-fg-2">
              {company.map((c) => (
                <li key={c.href}>
                  <Link prefetch={false} href={c.href} className="-my-1 inline-block py-1 hover:text-fg">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Free tools run full width under the columns, so the service columns keep their room */}
          <div className="col-span-full border-t border-line pt-8">
            <h2 className="t-label text-fg-3">
              <Link prefetch={false} href="/tools" className="-my-2 inline-block py-2 hover:text-accent-text">
                Free tools
              </Link>
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.95rem] text-fg-2">
              {freeTools.map((c) => (
                <li key={c.href}>
                  <Link prefetch={false} href={c.href} className="-my-1 inline-block py-1 hover:text-fg">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Giant wordmark — condensed at rest, widens on hover (variable font width axis).
          Sized so the widest state still fits the container. */}
      <div className="wrap select-none overflow-hidden" aria-hidden="true">
        <p className="footer-word whitespace-nowrap text-center text-[9.4vw] font-[850] leading-[0.8] tracking-[-0.05em] text-fg/90">
          ARCADE ALLIANCE
        </p>
      </div>

      <div className="wrap flex flex-col gap-4 border-t border-line py-8 text-sm text-fg-3 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.legalNote}
        </p>
        <ul className="flex gap-6">
          <li>
            <Link prefetch={false} href="/privacy" className="-my-1 inline-block py-1 hover:text-fg">
              Privacy
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/terms" className="-my-1 inline-block py-1 hover:text-fg">
              Terms
            </Link>
          </li>
          <li>
            <Link href="/sitemap.xml" className="-my-1 inline-block py-1 hover:text-fg" prefetch={false}>
              Sitemap
            </Link>
          </li>
          <li>
            <ConsentSettingsButton className="-my-1 py-1 hover:text-fg" />
          </li>
        </ul>
      </div>
    </footer>
  );
}
