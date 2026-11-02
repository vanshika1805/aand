'use client';

import { createElement, useState, type CSSProperties, type FormEvent } from 'react';
import {
  ArrowRight,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  Check,
  ChartLine,
  Factory,
  GraduationCap,
  HeartHandshake,
  Hospital,
  Megaphone,
  Monitor,
  Newspaper,
  Scissors,
  ShoppingCart,
  Smartphone,
  Stethoscope,
  Store,
  Tablet,
  Ticket,
  UserRound,
} from 'lucide-react';
import type { SiteSection, SiteSkin } from '@/content/solutions/skins';
import { palette } from '@/content/solutions/palette';
import { WindowFrame } from '@/components/prototypes/Frames';
import { inr, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { itemIcon } from './item-icons';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * Site engine (D-053): a sample website inside a browser frame, with desktop / tablet / phone widths
 * (the page lays itself out by the frame's width), working navigation, a cart, listing filters and forms.
 * Brand name and colour follow "Make it yours".
 */

const ART = {
  factory: Factory,
  store: Store,
  building: Building2,
  chart: ChartLine,
  school: GraduationCap,
  hospital: Hospital,
  hotel: BedDouble,
  doctor: Stethoscope,
  notice: Megaphone,
  person: UserRound,
  salon: Scissors,
  cause: HeartHandshake,
  job: BriefcaseBusiness,
  news: Newspaper,
  ticket: Ticket,
} as const;
const WIDTH = { desktop: '100%', tablet: '48rem', phone: '24rem' } as const;

export default function SiteEngine({ skin, slug }: EngineProps<SiteSkin>) {
  const brand = useBrandName(skin.brand);
  const [device, setDevice] = useState<keyof typeof WIDTH>('desktop');
  const [pageId, setPageId] = useState(skin.pages[0]!.id);
  const [cart, setCart] = useState<string[]>([]);
  const [toast, showToast] = useToast();
  const page = skin.pages.find((p) => p.id === pageId)!;
  const highlights = page.sections.flatMap((x) => (x.kind === 'strip' ? x.items : []));
  const hasShop = skin.pages.some((p) => p.sections.some((s) => s.kind === 'products'));
  const host = skin.address.replace(/^https?:\/\//, '');

  return (
    <div className="proto">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Segmented
          label="Screen size"
          value={device}
          onChange={setDevice}
          options={[
            { value: 'desktop', label: <span className="inline-flex items-center gap-1.5"><Monitor size={13} aria-hidden="true" /> Desktop</span> },
            { value: 'tablet', label: <span className="inline-flex items-center gap-1.5"><Tablet size={13} aria-hidden="true" /> Tablet</span> },
            { value: 'phone', label: <span className="inline-flex items-center gap-1.5"><Smartphone size={13} aria-hidden="true" /> Phone</span> },
          ]}
        />
        <AddOnStrip slug={slug} />
      </div>
      <div className="mx-auto transition-[max-width] duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ maxWidth: WIDTH[device] }}>
        <WindowFrame address={host} bodyClassName="h-[36rem] bg-white">
          <div data-lenis-prevent className="ui-scroll site-page h-full">
            <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-3">
              <button type="button" onClick={() => setPageId(skin.pages[0]!.id)} className="flex items-center gap-2 text-[0.9rem] font-[850] tracking-[-0.02em]">
                <span className="grid size-6 place-items-center rounded-md bg-[var(--brand-ink)] text-[0.6rem] text-white" aria-hidden="true">
                  {brand.slice(0, 1).toUpperCase()}
                </span>
                {brand}
              </button>
              <nav aria-label={`${brand} menu`} className="flex items-center gap-1">
                <ul className="hidden gap-1 @xl:flex">
                  {skin.pages.map((p) => (
                    <li key={p.id}>
                      <button type="button" aria-current={p.id === pageId ? 'page' : undefined} onClick={() => setPageId(p.id)} className={cx('rounded-full px-3 py-1 text-[0.74rem] font-semibold', p.id === pageId ? 'bg-surface-2' : 'text-fg-2 hover:text-fg')}>
                        {p.label}
                      </button>
                    </li>
                  ))}
                </ul>
                {hasShop && (
                  <span className="relative ml-1 grid size-8 place-items-center rounded-full bg-surface-2" aria-label={`Cart: ${cart.length} items`}>
                    <ShoppingCart size={15} aria-hidden="true" />
                    {cart.length > 0 && <span className="ui-pop absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[var(--brand-ink)] text-[0.55rem] font-bold text-white">{cart.length}</span>}
                  </span>
                )}
              </nav>
            </header>
            <div className="mx-5 mt-3 @xl:hidden">
              <Segmented label="Pages" value={pageId} onChange={setPageId} options={skin.pages.map((p) => ({ value: p.id, label: p.label }))} />
            </div>
            <div key={page.id} className="ui-pop">
              {page.sections.map((s, i) => (
                <Section key={i} s={s} brand={brand} highlights={highlights} cart={cart} addToCart={(id, name) => {
                  setCart((c) => [...c, id]);
                  showToast(`${name} added to the cart.`);
                }} showToast={showToast} goTo={(label) => {
                  const target = skin.pages.find((p) => p.label === label);
                  if (target) setPageId(target.id);
                }} />
              ))}
            </div>
            <footer className="mt-6 border-t border-line px-5 py-5 text-[0.68rem] text-fg-3">
              © {brand} · Sample website by Arcade Alliance Network · {host}
            </footer>
          </div>
        </WindowFrame>
      </div>
      <DemoToast message={toast} />
    </div>
  );
}

/** "Dr A. Rao" → "AR" */
const initials = (name: string) =>
  name
    .replace(/^(dr|mr|ms|mrs)\.?\s+/i, '')
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0]!.toUpperCase())
    .slice(0, 2)
    .join('');

function Section({
  s,
  brand,
  cart,
  addToCart,
  showToast,
  goTo,
  highlights,
}: {
  s: SiteSection;
  brand: string;
  cart: string[];
  addToCart: (id: string, name: string) => void;
  showToast: (m: string) => void;
  goTo: (label: string) => void;
  /** The page's strip items, shown over the hero picture */
  highlights: string[];
}) {
  const [filter, setFilter] = useState('All');
  const [sent, setSent] = useState(false);

  switch (s.kind) {
    case 'hero': {
      const Art = ART[s.art];
      return (
        <section className="grid gap-6 px-5 py-8 @xl:grid-cols-[1.2fr_1fr] @xl:items-center @xl:py-12">
          <div>
            <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[var(--brand-ink)]">{s.eyebrow}</p>
            <h4 className="mt-2 text-[1.6rem] font-[850] leading-[1.05] tracking-[-0.035em] @xl:text-[2.1rem]">{s.title.replace('{brand}', brand)}</h4>
            <p className="mt-3 max-w-md text-[0.8rem] text-fg-2">{s.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="ui-btn !rounded-full !px-4" onClick={() => goTo('Contact')}>
                {s.cta} <ArrowRight size={13} aria-hidden="true" />
              </button>
              {s.cta2 && (
                <button type="button" className="ui-btn ui-btn-ghost !rounded-full !px-4" onClick={() => showToast('In a live site this opens the brochure PDF.')}>
                  {s.cta2}
                </button>
              )}
            </div>
          </div>
          <div aria-hidden="true" className="site-art relative aspect-[4/3] overflow-hidden rounded-2xl">
            <span className="site-dots absolute inset-0" />
            <span className="site-ring absolute left-1/2 top-1/2 aspect-square h-[82%] -translate-x-1/2 -translate-y-1/2" />
            <span className="site-ring absolute left-1/2 top-1/2 aspect-square h-[52%] -translate-x-1/2 -translate-y-1/2" />
            <span className="site-tile absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[1.6rem] bg-white @xl:size-28">
              <Art size={48} strokeWidth={1.4} className="text-[var(--brand-ink)]" />
            </span>
            {/* The page's highlights float over the picture, as on a real landing page */}
            {highlights.slice(0, 2).map((h, i) => (
              <span
                key={h}
                className={cx(
                  'site-float absolute flex max-w-[62%] items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1.5 text-[0.64rem] font-semibold shadow-[var(--shadow-md)]',
                  i === 0 ? 'left-[5%] top-[8%]' : 'bottom-[8%] right-[5%] [animation-delay:-2.5s]',
                )}
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[var(--brand-ink)] text-white">
                  <Check size={10} strokeWidth={3} />
                </span>
                <span className="truncate">{h}</span>
              </span>
            ))}
          </div>
        </section>
      );
    }
    case 'strip':
      return (
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-y border-line bg-surface-2/50 px-5 py-3 text-[0.72rem] font-semibold text-fg-2">
          {s.items.map((x) => (
            <li key={x} className="flex items-center gap-1.5">
              <Check size={13} className="text-[var(--brand-ink)]" aria-hidden="true" /> {x}
            </li>
          ))}
        </ul>
      );
    case 'features':
      return (
        <section className="px-5 py-8">
          <h4 className="text-[1.15rem] font-[800] tracking-[-0.02em]">{s.title}</h4>
          <ul className="mt-4 grid gap-3 @xl:grid-cols-3">
            {s.items.map((f, i) => (
              <li key={f.title} className="rounded-xl border border-line p-4">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--brand)_14%,#fff)] text-[0.7rem] font-[850] text-[var(--brand-ink)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-3 text-[0.82rem] font-[750]">{f.title}</p>
                <p className="mt-1 text-[0.74rem] text-fg-2">{f.text}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    case 'products':
      return (
        <section className="px-5 py-8">
          <h4 className="text-[1.15rem] font-[800] tracking-[-0.02em]">{s.title}</h4>
          <ul className="mt-4 grid grid-cols-2 gap-3 @xl:grid-cols-4">
            {s.items.map((p) => (
              <li key={p.id} className="rounded-xl border border-line p-2.5">
                <div
                  aria-hidden="true"
                  className="relative grid aspect-square place-items-center overflow-hidden rounded-lg @xl:aspect-[4/3]"
                  style={{ background: `linear-gradient(150deg, color-mix(in oklab, ${palette[p.tone][0]} 26%, #fff), color-mix(in oklab, ${palette[p.tone][0]} 8%, #fff))` }}
                >
                  <span className="site-dots absolute inset-0 opacity-60" />
                  <span className="relative grid aspect-square w-[46%] place-items-center rounded-full bg-white/75 shadow-[var(--shadow-sm)]">
                    {createElement(itemIcon(p.name), { strokeWidth: 1.4, className: 'h-1/2 w-1/2', style: { color: palette[p.tone][1] } })}
                  </span>
                </div>
                {p.tag && <span className="ui-chip ui-brand mt-2">{p.tag}</span>}
                <p className="mt-1.5 truncate text-[0.76rem] font-semibold">{p.name}</p>
                <p className="flex items-center justify-between text-[0.74rem]">
                  <span className="font-[750] tabular-nums">{inr(p.price)}</span>
                  <button type="button" className="ui-btn !min-h-0 !px-2 !py-1 !text-[0.66rem]" onClick={() => addToCart(p.id, p.name)}>
                    {cart.includes(p.id) ? 'Add again' : 'Add'}
                  </button>
                </p>
              </li>
            ))}
          </ul>
          {cart.length > 0 && (
            <p className="ui-pop mt-3 flex items-center justify-between rounded-xl bg-surface-2 px-3 py-2 text-[0.74rem]">
              <span>
                {cart.length} in cart · {inr(s.items.filter((p) => cart.includes(p.id)).reduce((t, p) => t + p.price * cart.filter((c) => c === p.id).length, 0))}
              </span>
              <button type="button" className="ui-btn !min-h-0 !py-1" onClick={() => showToast('Checkout: UPI first, cards and COD — on one screen.')}>
                Checkout
              </button>
            </p>
          )}
        </section>
      );
    case 'listings': {
      const CardArt = ART[s.art ?? 'building'];
      const people = s.art === 'doctor' || s.art === 'person';
      const shown = filter === 'All' ? s.items : s.items.filter((l) => l.filter === filter);
      return (
        <section className="px-5 py-8">
          <h4 className="text-[1.15rem] font-[800] tracking-[-0.02em]">{s.title}</h4>
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter listings">
            {['All', ...s.filters].map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={cx('ui-chip', filter === f ? 'ui-brand' : 'ui-grey')}>
                {f}
              </button>
            ))}
          </div>
          <ul className="mt-3 grid gap-3 @xl:grid-cols-3">
            {shown.map((l) => (
              <li key={l.id} className="ui-pop overflow-hidden rounded-xl border border-line">
                <div
                  aria-hidden="true"
                  className="relative grid aspect-[16/9] place-items-center overflow-hidden @xl:aspect-[2/1]"
                  style={{ background: `linear-gradient(150deg, color-mix(in oklab, ${palette[l.tone][0]} 24%, #fff), color-mix(in oklab, ${palette[l.tone][0]} 8%, #fff))` } as CSSProperties}
                >
                  <span className="site-dots absolute inset-0 opacity-60" />
                  {people ? (
                    // People (doctors, coaches) get a profile-style avatar rather than an icon
                    <span className="relative">
                      <span className="grid size-16 place-items-center rounded-full bg-white text-[1.05rem] font-[850] shadow-[var(--shadow-sm)]" style={{ color: palette[l.tone][1] }}>
                        {initials(l.title)}
                      </span>
                      <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border-2 border-white bg-[var(--brand-ink)] text-white">
                        <CardArt size={12} strokeWidth={2} />
                      </span>
                    </span>
                  ) : (
                    <span className="relative grid size-14 place-items-center rounded-2xl bg-white shadow-[var(--shadow-sm)]">
                      <CardArt size={26} strokeWidth={1.4} style={{ color: palette[l.tone][1] }} />
                    </span>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-[0.8rem] font-[750]">{l.title}</p>
                  <p className="text-[0.7rem] text-fg-3">{l.place}</p>
                  <p className="mt-1 text-[0.7rem] text-fg-2">{l.facts}</p>
                  <p className="mt-2 flex items-center justify-between">
                    <span className="text-[0.82rem] font-[800]">{l.price}</span>
                    <button
                      type="button"
                      className="ui-btn !min-h-0 !py-1 !text-[0.66rem]"
                      onClick={() => showToast((s.ctaToast ?? 'Site visit request for {title} sent to the sales team.').replace('{title}', l.title))}
                    >
                      {s.cta ?? 'Book a visit'}
                    </button>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      );
    }
    case 'steps':
      return (
        <section className="px-5 py-8">
          <h4 className="text-[1.15rem] font-[800] tracking-[-0.02em]">{s.title}</h4>
          <ol className="mt-4 grid gap-3 @xl:grid-cols-4">
            {s.items.map((x, i) => (
              <li key={x} className="rounded-xl bg-surface-2/60 p-3 text-[0.76rem]">
                <span className="proto-step-num !h-7 !min-w-7 text-[0.7rem]">{i + 1}</span>
                <p className="mt-2 font-semibold">{x}</p>
              </li>
            ))}
          </ol>
        </section>
      );
    case 'form': {
      const submit = (e: FormEvent) => {
        e.preventDefault();
        setSent(true);
        showToast(s.success);
      };
      return (
        <section className="px-5 py-8">
          <div className="rounded-2xl bg-surface-2/60 p-5">
            <h4 className="text-[1.15rem] font-[800] tracking-[-0.02em]">{s.title}</h4>
            <p className="mt-1 text-[0.76rem] text-fg-2">{s.text}</p>
            {sent ? (
              <p className="ui-pop mt-4 flex items-center gap-2 rounded-xl bg-white p-3 text-[0.8rem] font-semibold">
                <Check size={16} className="ui-text-green" aria-hidden="true" /> {s.success}
              </p>
            ) : (
              <form onSubmit={submit} className="mt-4 grid gap-2 @xl:grid-cols-2">
                {s.fields.map((f) => (
                  <label key={f} className="text-[0.7rem] font-semibold">
                    {f}
                    <input className="ui-input mt-1" placeholder={f} />
                  </label>
                ))}
                <button type="submit" className="ui-btn @xl:col-span-2">
                  {s.button}
                </button>
              </form>
            )}
          </div>
        </section>
      );
    }
    case 'cta':
      return (
        <section className="px-5 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--brand-ink)] p-5 text-white">
            <p className="text-[1rem] font-[800]">{s.title}</p>
            <button type="button" className="rounded-full bg-white px-4 py-2 text-[0.74rem] font-semibold text-[var(--brand-ink)]" onClick={() => goTo('Contact')}>
              {s.button}
            </button>
          </div>
        </section>
      );
  }
}
