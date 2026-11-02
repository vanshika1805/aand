import Link from 'next/link';
import { Page } from '@/components/layout/Page';
import { Button } from '@/components/ui/Button';

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Creators', href: '/creators' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <Page>
      <section className="theme-light relative isolate overflow-clip">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <div className="wrap flex min-h-[78svh] flex-col justify-center py-20">
          <p className="t-label fade-now text-fg-3">Error 404</p>
          <h1 className="mt-6">
            <span className="kinetic-width block text-[clamp(6rem,26vw,22rem)] font-[850] leading-[0.8] tracking-[-0.06em] text-accent-text">
              404
            </span>
            <span className="t-h1 mt-6 block">This page left the arcade.</span>
          </h1>
          <p className="t-lead fade-now mt-6 max-w-xl text-fg-2">
            The link may be old or mistyped. Here are some places worth going instead:
          </p>
          <ul className="fade-now mt-8 flex flex-wrap gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="chip hover:border-fg hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/">Back to home</Button>
          </div>
        </div>
      </section>
    </Page>
  );
}
