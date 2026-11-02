import type { CSSProperties } from 'react';
import { ChartColumn, Languages, ListChecks, Palette, Plug, Server, ShieldCheck, Workflow } from 'lucide-react';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';
import { cx } from '@/lib/utils';

const ITEMS = [
  { icon: Workflow, title: 'Your workflow', text: 'Steps, approvals and statuses the way your team works today.' },
  { icon: ShieldCheck, title: 'Roles & permissions', text: 'Who sees and changes what — by branch, team or person.' },
  { icon: ListChecks, title: 'Fields & forms', text: 'Your terms, your fields, your numbering and units.' },
  { icon: ChartColumn, title: 'Reports', text: 'The numbers you check every day, in your format.' },
  { icon: Plug, title: 'Integrations', text: 'Tally, WhatsApp, payments, couriers and the tools you already use.' },
  { icon: Palette, title: 'Your brand', text: 'Your name, logo and colours on every screen and document.' },
  { icon: Languages, title: 'Language', text: 'English, Hindi or a regional language for staff and customers.' },
  { icon: Server, title: 'Hosting', text: 'Our cloud, your cloud account or your own server.' },
];

/** "Everything here is a starting point" (D-052): the eight things every build is tailored on. */
export function BuiltAroundYou({ theme = 'sand', compact = false }: { theme?: SectionTheme; compact?: boolean }) {
  return (
    <section className={cx(`theme-${theme}`, compact ? 'py-16 md:py-24' : 'section-y')}>
      <div className="wrap">
        <SectionHeading
          label="Built around you"
          title="Every demo is a *starting point.*"
          intro="Nothing here is sold as-is. Each one is rebuilt around your business — these are the things we tailor on every project."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal bg-surface p-6" style={{ '--d': `${(i % 4) * 70}ms` } as CSSProperties}>
              <Icon size={22} className="text-accent-text" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-[700] tracking-[-0.02em]">{title}</h3>
              <p className="mt-1.5 text-fg-2">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
