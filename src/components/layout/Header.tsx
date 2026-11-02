import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { mainNav } from '@/content/site';
import { categories, servicesIn } from '@/content/services';
import { catalogue, isLive, solutionCategories } from '@/content/solutions';
import { industries } from '@/content/industries';
import { Button } from '@/components/ui/Button';
import { HeaderShell } from './HeaderShell';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLink } from './NavLink';

/** Site header: logo, main nav with a services mega-menu (CSS hover/focus), CTA. */
export function Header() {
  const menuCategories = categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    services: servicesIn(c.slug).map((s) => ({ slug: s.slug, name: s.name })),
  }));

  // Solutions menu: per category, live demos first, then the best-known on-request entries
  const menuSolutions = solutionCategories.map((c) => {
    const all = catalogue.filter((e) => e.category === c.slug);
    const top = [...all.filter(isLive), ...all.filter((e) => !isLive(e))].slice(0, 5);
    return { slug: c.slug, name: c.name, count: all.length, items: top.map((e) => ({ slug: e.slug, name: e.name, live: isLive(e) })) };
  });

  return (
    <HeaderShell>
      <div className="wrap relative flex h-[4.5rem] items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Arcade Alliance Network — home" className="relative z-[61] shrink-0 justify-self-start">
          <Logo />
        </Link>

        {/* Floating pill navigation (D-046) */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-line bg-[rgb(255_255_255/0.8)] p-1.5 text-[0.92rem] shadow-[var(--shadow-sm)]">
            {mainNav.map((item) =>
              item.href === '/services' ? (
                <li key={item.href} className="has-mega">
                  <NavLink href="/services" className="gap-1">
                    Services <ChevronDown size={14} aria-hidden="true" />
                  </NavLink>
                  <div className="mega absolute inset-x-0 top-full px-[clamp(1rem,4vw,3rem)] pt-2">
                    <div className="grid grid-cols-[repeat(4,1fr)_1.1fr] gap-8 rounded-[var(--radius-lg)] border border-line bg-surface p-8 shadow-[var(--shadow-lg)]">
                      {menuCategories.map((cat) => (
                        <div key={cat.slug}>
                          <Link
                            prefetch={false}
                            href={`/services/${cat.slug}`}
                            className="t-label mb-4 inline-block text-accent-text hover:underline"
                          >
                            {cat.name}
                          </Link>
                          <ul className="space-y-2.5">
                            {cat.services.map((s) => (
                              <li key={s.slug}>
                                <Link prefetch={false} href={`/services/${s.slug}`} className="link-underline text-fg-2 hover:text-fg">
                                  {s.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="flex flex-col justify-between rounded-[var(--radius-md)] bg-surface-2 p-6">
                        <p className="text-lg font-semibold leading-snug">
                          Not sure what you need? Tell us the goal — we’ll recommend the mix.
                        </p>
                        <Button href="/order-service" size="sm" className="mt-6 self-start">
                          Start a project
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              ) : item.href === '/solutions' ? (
                <li key={item.href} className="has-mega">
                  <NavLink href="/solutions" className="gap-1">
                    Solutions <ChevronDown size={14} aria-hidden="true" />
                  </NavLink>
                  <div className="mega absolute inset-x-0 top-full px-[clamp(1rem,4vw,3rem)] pt-2">
                    <div className="grid grid-cols-[repeat(4,1fr)_1.1fr] gap-8 rounded-[var(--radius-lg)] border border-line bg-surface p-8 shadow-[var(--shadow-lg)]">
                      {menuSolutions.map((cat) => (
                        <div key={cat.slug}>
                          <Link prefetch={false} href={`/solutions?type=${cat.slug}`} className="t-label mb-4 inline-block text-accent-text hover:underline">
                            {cat.name} · {cat.count}
                          </Link>
                          <ul className="space-y-2.5">
                            {cat.items.map((e) => (
                              <li key={e.slug}>
                                <Link prefetch={false} href={e.live ? `/solutions/${e.slug}` : `/solutions#${e.slug}`} className="link-underline text-fg-2 hover:text-fg">
                                  {e.name}
                                </Link>
                                {e.live && <span className="mega-live">Live</span>}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="flex flex-col justify-between rounded-[var(--radius-md)] bg-surface-2 p-6">
                        <div>
                          <Link prefetch={false} href="/industries" className="t-label mb-4 inline-block text-accent-text hover:underline">
                            By industry
                          </Link>
                          <ul className="flex flex-wrap gap-1.5">
                            {industries.slice(0, 8).map((i) => (
                              <li key={i.slug}>
                                <Link prefetch={false} href={`/industries/${i.slug}`} className="chip bg-surface py-1 text-[0.8rem] hover:text-fg">
                                  {i.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Button href="/solutions" size="sm" className="mt-6 self-start">
                          All solutions
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Button href="/order-service" size="sm" className="hidden sm:inline-flex">
            Start a project
          </Button>
          <MobileMenu
            categories={menuCategories}
            solutionLinks={[...menuSolutions.map((c) => ({ href: `/solutions?type=${c.slug}`, label: c.name })), { href: '/industries', label: 'By industry' }]}
          />
        </div>
      </div>
    </HeaderShell>
  );
}
