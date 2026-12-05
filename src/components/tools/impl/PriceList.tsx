'use client';

import { useRef } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { Field, NumberInput, money, num, printNode, useStoredState } from '../kit';
import { ColorSwatches, DocShell, LogoPicker, Section, useOrg, type Org } from '../doc';
import { useQrSvg } from '../QrBlock';

/**
 * Menu card & price list maker (D-082): categories and items with prices (half/full for menus, MRP and offer price
 * for price lists), veg / non-veg marks, three designs, an optional QR code (order on WhatsApp, online menu,
 * reviews) and A4 printing.
 */

type Kind = 'menu' | 'price-list';
type Theme = 'classic' | 'modern' | 'dark';
type Tag = '' | 'veg' | 'nonveg' | 'new' | 'best' | 'spicy' | 'offer';

interface Item {
  id: number;
  name: string;
  desc: string;
  price: string;
  price2: string;
  tag: Tag;
}

interface Category {
  id: number;
  name: string;
  items: Item[];
}

interface Draft {
  v: 1;
  title: string;
  tagline: string;
  currency: string;
  theme: Theme;
  columns: 1 | 2;
  twoPrices: boolean;
  label1: string;
  label2: string;
  cats: Category[];
  footer: string;
  qrUrl: string;
  qrLabel: string;
  color: string;
  nextId: number;
}

const CURRENCIES = ['INR', 'USD', 'GBP', 'EUR', 'AED', 'CAD', 'AUD', 'SGD'];
const MENU_TAGS: { value: Tag; label: string }[] = [
  { value: '', label: 'No mark' },
  { value: 'veg', label: 'Veg' },
  { value: 'nonveg', label: 'Non-veg' },
  { value: 'best', label: 'Bestseller' },
  { value: 'new', label: 'New' },
  { value: 'spicy', label: 'Spicy' },
];
const LIST_TAGS: { value: Tag; label: string }[] = [
  { value: '', label: 'No mark' },
  { value: 'new', label: 'New' },
  { value: 'best', label: 'Bestseller' },
  { value: 'offer', label: 'Offer' },
];

let seq = 100;
const it = (name: string, desc: string, price: string, price2 = '', tag: Tag = ''): Item => ({ id: seq++, name, desc, price, price2, tag });

function sample(kind: Kind): Draft {
  seq = 100;
  if (kind === 'price-list')
    return {
      v: 1,
      title: 'Sharma Hardware & Paints',
      tagline: 'Price list · valid from 1 December 2026',
      currency: 'INR',
      theme: 'modern',
      columns: 1,
      twoPrices: true,
      label1: 'Our price',
      label2: 'MRP',
      cats: [
        { id: 1, name: 'Paints (per litre)', items: [it('Interior emulsion — premium', '1 L · washable, low odour', '420', '480', 'best'), it('Exterior weatherproof emulsion', '1 L · 7-year warranty', '510', '575'), it('Wood primer', '1 L', '260', '290')] },
        { id: 2, name: 'Plumbing', items: [it('CPVC pipe ¾ inch', 'per 3 m length', '385', '430'), it('Ball valve ¾ inch, brass', 'per piece', '320', '360', 'offer'), it('PTFE tape', 'pack of 10', '120', '150')] },
        { id: 3, name: 'Tools', items: [it('Cordless drill 12 V', 'with 2 batteries', '3,450', '4,199', 'new'), it('Measuring tape 5 m', 'per piece', '160', '199')] },
      ],
      footer: 'Prices include GST. Subject to change without notice. Delivery free above ₹5,000 within city limits.',
      qrUrl: 'https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20order',
      qrLabel: 'Scan to order on WhatsApp',
      color: '#b45309',
      nextId: 200,
    };
  return {
    v: 1,
    title: 'The Spice Room',
    tagline: 'North Indian kitchen · Hazratganj, Lucknow',
    currency: 'INR',
    theme: 'classic',
    columns: 2,
    twoPrices: true,
    label1: 'Half',
    label2: 'Full',
    cats: [
      { id: 1, name: 'Starters', items: [it('Paneer tikka', 'Cottage cheese, smoked in the tandoor', '180', '320', 'veg'), it('Chicken seekh kebab', 'Minced chicken, mint chutney', '210', '380', 'nonveg'), it('Hara bhara kebab', 'Spinach and peas patties', '150', '260', 'veg')] },
      { id: 2, name: 'Main course', items: [it('Paneer butter masala', 'Rich tomato and cashew gravy', '190', '340', 'best'), it('Dal makhani', 'Black lentils slow-cooked overnight', '150', '260', 'veg'), it('Butter chicken', 'Tandoori chicken in makhani gravy', '240', '420', 'nonveg'), it('Mutton rogan josh', 'Kashmiri chillies, slow-cooked', '290', '520', 'spicy')] },
      { id: 3, name: 'Breads & rice', items: [it('Butter naan', '', '55', '', 'veg'), it('Laccha paratha', '', '60', '', 'veg'), it('Veg biryani', 'With raita', '180', '310', 'veg'), it('Chicken biryani', 'Lucknowi dum style, with raita', '220', '380', 'nonveg')] },
      { id: 4, name: 'Desserts & drinks', items: [it('Gulab jamun (2 pcs)', '', '80', '', 'veg'), it('Kulfi falooda', '', '120', '', 'new'), it('Masala chaas', '', '60', '', 'veg')] },
    ],
    footer: 'All prices include GST. Please tell us about any allergies before you order.',
    qrUrl: 'https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20order',
    qrLabel: 'Scan to order on WhatsApp',
    color: '#be123c',
    nextId: 200,
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).cats));

function Mark({ tag, color }: { tag: Tag; color: string }) {
  if (tag === 'veg' || tag === 'nonveg') {
    const c = tag === 'veg' ? '#15803d' : '#b91c1c';
    return (
      <span className="inline-grid size-[0.85em] shrink-0 place-items-center border-[0.09em]" style={{ borderColor: c }} aria-label={tag === 'veg' ? 'Vegetarian' : 'Non-vegetarian'} role="img">
        <span className={cx('size-[0.42em]', tag === 'veg' ? 'rounded-full' : '[clip-path:polygon(50%_0,100%_100%,0_100%)]')} style={{ background: c }} />
      </span>
    );
  }
  if (!tag) return null;
  const label = tag === 'best' ? 'Bestseller' : tag === 'new' ? 'New' : tag === 'spicy' ? 'Spicy' : 'Offer';
  return (
    <span className="shrink-0 rounded-full px-[0.5em] py-[0.05em] text-[0.62em] font-[800] uppercase tracking-[0.08em] text-white" style={{ background: tag === 'spicy' ? '#dc2626' : color }}>
      {label}
    </span>
  );
}

function MenuPaper({ d, org, kind, qr }: { d: Draft; org: Org; kind: Kind; qr: string | null }) {
  const fmt = (v: string) => {
    const n = num(v);
    if (!v.trim()) return '';
    return n ? money(n, d.currency, n % 1 ? 2 : 0) : v;
  };
  const dark = d.theme === 'dark';
  const serif = d.theme === 'classic' ? { fontFamily: "Georgia, 'Times New Roman', serif" } : undefined;
  const isList = kind === 'price-list';
  const muted = dark ? 'text-white/60' : 'text-[#63636b]';
  return (
    <div className={cx('flex min-h-full flex-col', dark ? 'bg-[#141416] text-white' : d.theme === 'classic' ? 'bg-[#fffaf2] text-[#1c1917]' : 'bg-white text-[#0e0e12]')}>
      <header className="text-center">
        {org.logo && (
          // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
          <img src={org.logo} alt="" className="mx-auto mb-[0.5em] max-h-[3.6em] max-w-[9em] object-contain" />
        )}
        <p className="text-[2.1em] font-[800] leading-tight tracking-[-0.01em]" style={{ ...serif, color: dark ? '#fff' : d.color }}>
          {d.title || 'Your business'}
        </p>
        {d.tagline && <p className={cx('mt-[0.2em] text-[0.95em]', muted)}>{d.tagline}</p>}
        <div className="mx-auto mt-[0.8em] h-[0.15em] w-[4em]" style={{ background: d.color }} />
      </header>
      <div className={cx('mt-[1.4em] gap-x-[2.4em]', d.columns === 2 ? 'columns-2' : '')}>
        {d.cats.map((c) => (
          <section key={c.id} className="doc-keep mb-[1.4em] break-inside-avoid">
            <div className={cx('mb-[0.5em] flex items-end justify-between gap-[1em]', d.theme === 'modern' ? 'rounded-[0.3em] px-[0.6em] py-[0.25em] text-white' : 'border-b pb-[0.2em]')} style={d.theme === 'modern' ? { background: d.color } : { borderColor: `${d.color}66` }}>
              <h4 className="text-[1.15em] font-[800] uppercase tracking-[0.08em]" style={d.theme === 'modern' ? undefined : { ...serif, color: dark ? '#fff' : d.color }}>
                {c.name}
              </h4>
              {d.twoPrices && (
                <p className={cx('flex gap-[0.6em] text-[0.7em] font-[700] uppercase tracking-[0.08em]', d.theme === 'modern' ? 'text-white/85' : muted)}>
                  <span className="w-[4.6em] text-right">{isList ? d.label2 : d.label1}</span>
                  <span className="w-[4.6em] text-right">{isList ? d.label1 : d.label2}</span>
                </p>
              )}
            </div>
            <ul className="space-y-[0.45em]">
              {c.items
                .filter((i) => i.name.trim())
                .map((i) => (
                  <li key={i.id} className="flex items-start justify-between gap-[0.8em]">
                    <div className="min-w-0">
                      <p className="flex items-center gap-[0.4em] font-[700] leading-snug">
                        {(i.tag === 'veg' || i.tag === 'nonveg') && <Mark tag={i.tag} color={d.color} />}
                        <span>{i.name}</span>
                        {i.tag && i.tag !== 'veg' && i.tag !== 'nonveg' && <Mark tag={i.tag} color={d.color} />}
                      </p>
                      {i.desc && <p className={cx('text-[0.85em] leading-snug', muted)}>{i.desc}</p>}
                    </div>
                    <p className="flex shrink-0 gap-[0.6em] font-[700] tabular-nums">
                      {d.twoPrices ? (
                        isList ? (
                          <>
                            <span className={cx('w-[4.6em] text-right font-[500] line-through', muted)}>{fmt(i.price2)}</span>
                            <span className="w-[4.6em] text-right">{fmt(i.price)}</span>
                          </>
                        ) : (
                          <>
                            <span className="w-[4.6em] text-right">{i.price2 ? fmt(i.price) : ''}</span>
                            <span className="w-[4.6em] text-right">{i.price2 ? fmt(i.price2) : fmt(i.price)}</span>
                          </>
                        )
                      ) : (
                        <span>{fmt(i.price)}</span>
                      )}
                    </p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <footer className="mt-auto flex flex-wrap items-end justify-between gap-[1.2em] border-t pt-[0.9em]" style={{ borderColor: dark ? 'rgb(255 255 255 / 0.15)' : 'rgb(14 14 18 / 0.12)' }}>
        <div className={cx('max-w-[30em] text-[0.85em]', muted)}>
          {d.footer && <p>{d.footer}</p>}
          <p className="mt-[0.3em]">{[org.address, org.phone].filter(Boolean).join(' · ')}</p>
        </div>
        {qr && (
          <div className="flex items-center gap-[0.6em]">
            <p className="max-w-[7em] text-right text-[0.8em] font-[700] leading-snug">{d.qrLabel}</p>
            <div className="size-[5.2em] rounded-[0.3em] bg-white p-[0.25em] [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: qr }} />
          </div>
        )}
      </footer>
    </div>
  );
}

export default function PriceList({ kind: kindProp }: { kind: string }) {
  const kind: Kind = kindProp === 'price-list' ? 'price-list' : 'menu';
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>(`aan-tools-${kind}`, () => sample(kind), isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const qr = useQrSvg(d.qrUrl.trim(), 0);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const setCat = (id: number, p: Partial<Category>) => setD((x) => ({ ...x, cats: x.cats.map((c) => (c.id === id ? { ...c, ...p } : c)) }));
  const setItem = (cid: number, iid: number, p: Partial<Item>) =>
    setD((x) => ({ ...x, cats: x.cats.map((c) => (c.id === cid ? { ...c, items: c.items.map((i) => (i.id === iid ? { ...i, ...p } : i)) } : c)) }));
  const moveCat = (id: number, dir: -1 | 1) =>
    setD((x) => {
      const i = x.cats.findIndex((c) => c.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= x.cats.length) return x;
      const cats = [...x.cats];
      [cats[i], cats[j]] = [cats[j]!, cats[i]!];
      return { ...x, cats };
    });
  const tags = kind === 'menu' ? MENU_TAGS : LIST_TAGS;
  const itemCount = d.cats.reduce((s, c) => s + c.items.length, 0);

  const editor = (
    <>
      <Section title={kind === 'menu' ? 'Restaurant' : 'Business'}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Name on the card" className="@md:col-span-2">
            <input className="ui-input" value={d.title} onChange={(e) => patch({ title: e.target.value })} />
          </Field>
          <Field label="Line under the name" className="@md:col-span-2">
            <input className="ui-input" value={d.tagline} onChange={(e) => patch({ tagline: e.target.value })} />
          </Field>
          <Field label="Address">
            <input className="ui-input" value={org.address} onChange={(e) => setOrg((o) => ({ ...o, address: e.target.value }))} />
          </Field>
          <Field label="Phone">
            <input className="ui-input" value={org.phone} onChange={(e) => setOrg((o) => ({ ...o, phone: e.target.value }))} />
          </Field>
          <div className="flex flex-wrap items-center justify-between gap-3 @md:col-span-2">
            <LogoPicker value={org.logo} onChange={(v) => setOrg((o) => ({ ...o, logo: v }))} />
            <ColorSwatches value={d.color} onChange={(v) => patch({ color: v })} />
          </div>
        </div>
      </Section>
      <Section title="Design and prices">
        <div className="grid gap-3 @md:grid-cols-2">
          <div className="grid gap-1">
            <span className="text-[0.7rem] font-semibold text-fg-3">Design</span>
            <Segmented
              label="Design"
              value={d.theme}
              onChange={(v) => patch({ theme: v })}
              options={[
                { value: 'classic', label: 'Classic' },
                { value: 'modern', label: 'Modern' },
                { value: 'dark', label: 'Dark' },
              ]}
            />
          </div>
          <div className="grid gap-1">
            <span className="text-[0.7rem] font-semibold text-fg-3">Columns</span>
            <Segmented
              label="Columns"
              value={String(d.columns) as '1' | '2'}
              onChange={(v) => patch({ columns: v === '2' ? 2 : 1 })}
              options={[
                { value: '1', label: 'One' },
                { value: '2', label: 'Two' },
              ]}
            />
          </div>
          <Field label="Currency">
            <select className="ui-input" value={d.currency} onChange={(e) => patch({ currency: e.target.value })}>
              {CURRENCIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.twoPrices} onChange={(e) => patch({ twoPrices: e.target.checked })} />
            {kind === 'menu' ? 'Two prices (e.g. half / full)' : 'Show MRP crossed out next to your price'}
          </label>
          {d.twoPrices && (
            <>
              <Field label={kind === 'menu' ? 'First price label' : 'Your price label'}>
                <input className="ui-input" value={d.label1} onChange={(e) => patch({ label1: e.target.value })} />
              </Field>
              <Field label={kind === 'menu' ? 'Second price label' : 'Crossed-out price label'}>
                <input className="ui-input" value={d.label2} onChange={(e) => patch({ label2: e.target.value })} />
              </Field>
            </>
          )}
        </div>
      </Section>
      <Section title={kind === 'menu' ? 'Menu' : 'Products'} aside={`${d.cats.length} sections · ${itemCount} items`}>
        <div className="space-y-4">
          {d.cats.map((c, ci) => (
            <div key={c.id} className="rounded-[0.7rem] border border-line bg-bg p-3">
              <div className="flex items-end gap-2">
                <Field label="Section" className="flex-1">
                  <input className="ui-input font-[650]" value={c.name} onChange={(e) => setCat(c.id, { name: e.target.value })} />
                </Field>
                <button type="button" className="ui-icon-btn" onClick={() => moveCat(c.id, -1)} disabled={ci === 0} aria-label={`Move ${c.name} up`}>
                  <ArrowUp size={15} aria-hidden="true" />
                </button>
                <button type="button" className="ui-icon-btn" onClick={() => moveCat(c.id, 1)} disabled={ci === d.cats.length - 1} aria-label={`Move ${c.name} down`}>
                  <ArrowDown size={15} aria-hidden="true" />
                </button>
                <button type="button" className="ui-icon-btn" onClick={() => setD((x) => ({ ...x, cats: x.cats.filter((y) => y.id !== c.id) }))} aria-label={`Remove section ${c.name}`}>
                  <Trash size={15} aria-hidden="true" />
                </button>
              </div>
              <ul className="mt-2 space-y-2">
                {c.items.map((i) => (
                  <li key={i.id} className="rounded-[0.6rem] bg-surface p-2">
                    <div className="flex items-end gap-2">
                      <Field label="Item" className="flex-1">
                        <input className="ui-input" value={i.name} onChange={(e) => setItem(c.id, i.id, { name: e.target.value })} />
                      </Field>
                      <button type="button" className="ui-icon-btn" onClick={() => setCat(c.id, { items: c.items.filter((y) => y.id !== i.id) })} aria-label={`Remove ${i.name || 'item'}`}>
                        <Trash size={15} aria-hidden="true" />
                      </button>
                    </div>
                    <div className={cx('mt-2 grid gap-2', d.twoPrices ? 'grid-cols-2 @md:grid-cols-4' : 'grid-cols-2 @md:grid-cols-3')}>
                      <Field label={kind === 'menu' ? 'Description' : 'Size / unit'} className="col-span-2 @md:col-span-1">
                        <input className="ui-input" value={i.desc} onChange={(e) => setItem(c.id, i.id, { desc: e.target.value })} />
                      </Field>
                      <Field label={d.twoPrices ? d.label1 : 'Price'}>
                        <NumberInput value={i.price} onChange={(v) => setItem(c.id, i.id, { price: v })} />
                      </Field>
                      {d.twoPrices && (
                        <Field label={d.label2}>
                          <NumberInput value={i.price2} onChange={(v) => setItem(c.id, i.id, { price2: v })} />
                        </Field>
                      )}
                      <Field label="Mark">
                        <select className="ui-input" value={i.tag} onChange={(e) => setItem(c.id, i.id, { tag: e.target.value as Tag })}>
                          {tags.map((t) => (
                            <option key={t.value} value={t.value}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button" className="ui-btn ui-btn-ghost mt-2" onClick={() => setD((x) => ({ ...x, nextId: x.nextId + 1, cats: x.cats.map((y) => (y.id === c.id ? { ...y, items: [...y.items, { id: x.nextId, name: '', desc: '', price: '', price2: '', tag: '' }] } : y)) }))}>
                <Plus size={14} aria-hidden="true" /> Add item
              </button>
            </div>
          ))}
        </div>
        <button type="button" className="ui-btn mt-3" onClick={() => setD((x) => ({ ...x, nextId: x.nextId + 2, cats: [...x.cats, { id: x.nextId, name: 'New section', items: [{ id: x.nextId + 1, name: '', desc: '', price: '', price2: '', tag: '' }] }] }))}>
          <Plus size={14} aria-hidden="true" /> Add section
        </button>
      </Section>
      <Section title="Footer and QR code">
        <div className="grid gap-3">
          <Field label="Footer note">
            <input className="ui-input" value={d.footer} onChange={(e) => patch({ footer: e.target.value })} />
          </Field>
          <Field label="QR code link (optional)" hint="A WhatsApp order link, your online menu, a Google review link or your website.">
            <input className="ui-input" value={d.qrUrl} onChange={(e) => patch({ qrUrl: e.target.value })} spellCheck={false} />
          </Field>
          <Field label="Text next to the QR code">
            <input className="ui-input" value={d.qrLabel} onChange={(e) => patch({ qrLabel: e.target.value })} />
          </Field>
        </div>
      </Section>
    </>
  );

  return (
    <DocShell
      editor={editor}
      preview={
        <div ref={paperRef} className={cx('inv-paper doc-scale doc-a4 flex flex-col overflow-hidden rounded-[0.5rem] border border-line text-[0.62rem] leading-relaxed shadow-[var(--shadow-md)] @md:text-[0.72rem]', d.theme === 'dark' ? 'bg-[#141416]' : d.theme === 'classic' ? 'bg-[#fffaf2]' : 'bg-white')}>
          <div className="flex flex-1 flex-col p-[2.2em]">
            <MenuPaper d={d} org={org} kind={kind} qr={d.qrUrl.trim() ? qr : null} />
          </div>
        </div>
      }
      previewNote="A4 · saved on this device"
      onSample={() => setD(sample(kind))}
      onPrint={() => printNode(paperRef.current)}
    />
  );
}
