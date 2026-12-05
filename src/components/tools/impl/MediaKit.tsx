'use client';

import { useRef } from 'react';
import { Camera, Plus, Trash } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, NumberInput, compact, money, num, plain, printNode, readPhoto, useStoredState } from '../kit';
import { ColorSwatches, DocShell, Section } from '../doc';

/**
 * Creator media kit (D-082): a one-page rate card for brand deals — profile, platform stats with an engagement-rate
 * helper, audience split, packages and past brands — printed or saved as a PDF. Saved on this device.
 */

const PLATFORMS = ['Instagram', 'YouTube', 'YouTube Shorts', 'TikTok', 'Facebook', 'X', 'LinkedIn', 'Threads', 'Snapchat', 'Twitch', 'Blog / website', 'Podcast'];
const CURRENCIES = ['INR', 'USD', 'GBP', 'EUR', 'AED', 'CAD', 'AUD', 'SGD'];

interface Platform {
  id: number;
  name: string;
  handle: string;
  followers: string;
  views: string;
  likes: string;
  comments: string;
}
interface Split {
  id: number;
  label: string;
  pct: string;
}
interface Pack {
  id: number;
  name: string;
  detail: string;
  price: string;
}

interface Draft {
  v: 1;
  name: string;
  handle: string;
  niche: string;
  location: string;
  languages: string;
  bio: string;
  email: string;
  phone: string;
  website: string;
  photo: string;
  color: string;
  currency: string;
  platforms: Platform[];
  countries: Split[];
  ages: Split[];
  women: string;
  packs: Pack[];
  brands: string;
  highlight: string;
  nextId: number;
}

function sample(): Draft {
  return {
    v: 1,
    name: 'Riya Malhotra',
    handle: '@riyacooks',
    niche: 'Food, home cooking, kitchen gadgets',
    location: 'Lucknow, India',
    languages: 'Hindi, English',
    bio: 'I make quick, honest home-cooking videos for busy families — 20-minute recipes, kitchen tests and festive specials. My audience cooks along, saves recipes and asks where to buy what I use.',
    email: 'collabs@riyacooks.in',
    phone: '+91 98765 43210',
    website: 'riyacooks.in',
    photo: '',
    color: '#be123c',
    currency: 'INR',
    platforms: [
      { id: 1, name: 'Instagram', handle: '@riyacooks', followers: '184000', views: '62000', likes: '7400', comments: '310' },
      { id: 2, name: 'YouTube', handle: 'Riya Cooks', followers: '96500', views: '41000', likes: '2900', comments: '240' },
      { id: 3, name: 'YouTube Shorts', handle: 'Riya Cooks', followers: '96500', views: '118000', likes: '5200', comments: '95' },
    ],
    countries: [
      { id: 11, label: 'India', pct: '86' },
      { id: 12, label: 'UAE', pct: '4' },
      { id: 13, label: 'USA', pct: '3' },
    ],
    ages: [
      { id: 21, label: '18–24', pct: '22' },
      { id: 22, label: '25–34', pct: '41' },
      { id: 23, label: '35–44', pct: '24' },
      { id: 24, label: '45+', pct: '13' },
    ],
    women: '71',
    packs: [
      { id: 31, name: 'Instagram Reel', detail: '1 Reel (30–60 s) + 1 Story with link, usage rights 30 days', price: '45000' },
      { id: 32, name: 'YouTube integration', detail: '60–90 s product segment in a long video, link in description', price: '70000' },
      { id: 33, name: 'Launch bundle', detail: '2 Reels + 1 YouTube Short + 3 Stories over two weeks', price: '120000' },
    ],
    brands: 'Prestige, Borosil, Licious, Tata Sampann, Wonderchef',
    highlight: 'Best Reel: 2.4M views · 31K saves (Diwali sweets in 15 minutes)',
    nextId: 100,
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).platforms) && Array.isArray((v as Draft).packs));

/** Engagement per post = (likes + comments) ÷ followers. Views-based for short video if followers are 0. */
function engagement(p: Platform): number | null {
  const f = num(p.followers);
  const e = num(p.likes) + num(p.comments);
  if (f > 0 && e > 0) return (e / f) * 100;
  return null;
}

function Bars({ items, color }: { items: Split[]; color: string }) {
  return (
    <ul className="space-y-[0.35em]">
      {items
        .filter((i) => i.label && num(i.pct) > 0)
        .map((i) => (
          <li key={i.id} className="grid grid-cols-[5.5em_1fr_2.8em] items-center gap-[0.5em] text-[0.88em]">
            <span className="truncate">{i.label}</span>
            <span className="h-[0.55em] overflow-hidden rounded-full bg-[rgb(14_14_18/0.08)]">
              <span className="block h-full rounded-full" style={{ width: `${Math.min(100, num(i.pct))}%`, background: color }} />
            </span>
            <span className="text-right font-[700] tabular-nums">{plain(num(i.pct), 0)}%</span>
          </li>
        ))}
    </ul>
  );
}

export default function MediaKit() {
  const [d, setD] = useStoredState<Draft>('aan-tools-media-kit', sample, isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  type ListKey = 'platforms' | 'countries' | 'ages' | 'packs';
  const setIn = <K extends ListKey>(list: K, id: number, p: Partial<Draft[K][number]>) => setD((x) => ({ ...x, [list]: (x[list] as { id: number }[]).map((r) => (r.id === id ? { ...r, ...p } : r)) }));
  const remove = (list: ListKey, id: number) => setD((x) => ({ ...x, [list]: (x[list] as { id: number }[]).filter((r) => r.id !== id) }));
  const add = (list: ListKey, row: object) => setD((x) => ({ ...x, nextId: x.nextId + 1, [list]: [...(x[list] as object[]), { id: x.nextId, ...row }] }));

  // Total reach counts each account once (Shorts usually share the YouTube channel's subscribers).
  const seen = new Set<string>();
  const totalFollowers = d.platforms.reduce((s, p) => {
    const key = `${p.name.replace(' Shorts', '')}|${p.handle}`;
    if (seen.has(key)) return s;
    seen.add(key);
    return s + num(p.followers);
  }, 0);
  const rates = d.platforms.map(engagement).filter((x): x is number => x !== null);
  const avgEng = rates.length ? rates.reduce((a, b) => a + b, 0) / rates.length : null;
  const avgViews = d.platforms.length ? d.platforms.reduce((s, p) => s + num(p.views), 0) / d.platforms.length : 0;
  const brands = d.brands
    .split(',')
    .map((b) => b.trim())
    .filter(Boolean);
  const c = d.color;

  const editor = (
    <>
      <Section title="You">
        <div className="grid gap-3 @md:grid-cols-2">
          <div className="flex items-center gap-3 @md:col-span-2">
            <label className="relative grid size-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-dashed border-line bg-surface text-fg-3" title="Add photo">
              {d.photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- the visitor's own photo, a local data URL
                <img src={d.photo} alt="" className="size-full object-cover" />
              ) : (
                <Camera size={18} aria-hidden="true" />
              )}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Profile photo"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  const url = await readPhoto(f, 480, 480);
                  if (url) patch({ photo: url });
                }}
              />
            </label>
            <div className="grid flex-1 gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Accent colour</span>
              <ColorSwatches value={d.color} onChange={(v) => patch({ color: v })} />
            </div>
          </div>
          <Field label="Name">
            <input className="ui-input" value={d.name} onChange={(e) => patch({ name: e.target.value })} />
          </Field>
          <Field label="Main handle">
            <input className="ui-input" value={d.handle} onChange={(e) => patch({ handle: e.target.value })} />
          </Field>
          <Field label="Niche / topics" className="@md:col-span-2">
            <input className="ui-input" value={d.niche} onChange={(e) => patch({ niche: e.target.value })} />
          </Field>
          <Field label="Location">
            <input className="ui-input" value={d.location} onChange={(e) => patch({ location: e.target.value })} />
          </Field>
          <Field label="Languages">
            <input className="ui-input" value={d.languages} onChange={(e) => patch({ languages: e.target.value })} />
          </Field>
          <Field label="About you (2–3 sentences)" className="@md:col-span-2">
            <textarea className="ui-input !min-h-[4.5rem] resize-y" value={d.bio} onChange={(e) => patch({ bio: e.target.value })} />
          </Field>
          <Field label="Email for collabs">
            <input className="ui-input" value={d.email} onChange={(e) => patch({ email: e.target.value })} />
          </Field>
          <Field label="Phone / WhatsApp">
            <input className="ui-input" value={d.phone} onChange={(e) => patch({ phone: e.target.value })} />
          </Field>
          <Field label="Website (optional)" className="@md:col-span-2">
            <input className="ui-input" value={d.website} onChange={(e) => patch({ website: e.target.value })} />
          </Field>
        </div>
      </Section>
      <Section title="Platforms" aside={`${compact(totalFollowers)} total`}>
        <ul className="space-y-3">
          {d.platforms.map((p) => {
            const er = engagement(p);
            return (
              <li key={p.id} className="rounded-[0.7rem] border border-line bg-bg p-3">
                <div className="flex items-end gap-2">
                  <Field label="Platform" className="w-40">
                    <select className="ui-input" value={p.name} onChange={(e) => setIn('platforms', p.id, { name: e.target.value })}>
                      {PLATFORMS.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Handle" className="flex-1">
                    <input className="ui-input" value={p.handle} onChange={(e) => setIn('platforms', p.id, { handle: e.target.value })} />
                  </Field>
                  <button type="button" className="ui-icon-btn" onClick={() => remove('platforms', p.id)} aria-label={`Remove ${p.name}`}>
                    <Trash size={15} aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 @md:grid-cols-4">
                  <Field label="Followers">
                    <NumberInput value={p.followers} onChange={(v) => setIn('platforms', p.id, { followers: v })} />
                  </Field>
                  <Field label="Avg. views">
                    <NumberInput value={p.views} onChange={(v) => setIn('platforms', p.id, { views: v })} />
                  </Field>
                  <Field label="Avg. likes">
                    <NumberInput value={p.likes} onChange={(v) => setIn('platforms', p.id, { likes: v })} />
                  </Field>
                  <Field label="Avg. comments">
                    <NumberInput value={p.comments} onChange={(v) => setIn('platforms', p.id, { comments: v })} />
                  </Field>
                </div>
                <p className="mt-1.5 text-[0.7rem] text-fg-3">Engagement rate: {er === null ? '—' : `${plain(er, 2)}%`} (likes + comments ÷ followers)</p>
              </li>
            );
          })}
        </ul>
        <button type="button" className="ui-btn ui-btn-ghost mt-3" onClick={() => add('platforms', { name: 'Instagram', handle: '', followers: '', views: '', likes: '', comments: '' })}>
          <Plus size={14} aria-hidden="true" /> Add platform
        </button>
        <p className="mt-2 text-[0.68rem] text-fg-3">Use averages of your last 10–12 posts from Instagram Insights or YouTube Studio. Brands check, so keep them honest.</p>
      </Section>
      <Section title="Audience">
        <div className="grid gap-4">
          {(['countries', 'ages'] as const).map((list) => (
            <div key={list}>
              <p className="mb-2 text-[0.7rem] font-semibold text-fg-3">{list === 'countries' ? 'Top countries or cities' : 'Age groups'}</p>
              <ul className="space-y-2">
                {d[list].map((s) => (
                  <li key={s.id} className="flex items-end gap-2">
                    <input className="ui-input flex-1" value={s.label} onChange={(e) => setIn(list, s.id, { label: e.target.value })} aria-label="Label" />
                    <span className="w-24">
                      <NumberInput value={s.pct} onChange={(v) => setIn(list, s.id, { pct: v })} suffix="%" aria-label="Percent" />
                    </span>
                    <button type="button" className="ui-icon-btn" onClick={() => remove(list, s.id)} aria-label={`Remove ${s.label}`}>
                      <Trash size={15} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="ui-btn ui-btn-ghost mt-2" onClick={() => add(list, { label: '', pct: '' })}>
                <Plus size={14} aria-hidden="true" /> Add
              </button>
            </div>
          ))}
          <Field label="Women in your audience">
            <NumberInput value={d.women} onChange={(v) => patch({ women: v })} suffix="%" />
          </Field>
        </div>
      </Section>
      <Section title="Packages and brands">
        <div className="grid gap-3">
          <Field label="Currency">
            <select className="ui-input" value={d.currency} onChange={(e) => patch({ currency: e.target.value })}>
              {CURRENCIES.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
          <ul className="space-y-2">
            {d.packs.map((p) => (
              <li key={p.id} className="rounded-[0.6rem] bg-bg p-2">
                <div className="flex items-end gap-2">
                  <Field label="Package" className="flex-1">
                    <input className="ui-input" value={p.name} onChange={(e) => setIn('packs', p.id, { name: e.target.value })} />
                  </Field>
                  <Field label="Price (empty = on request)" className="w-36">
                    <NumberInput value={p.price} onChange={(v) => setIn('packs', p.id, { price: v })} />
                  </Field>
                  <button type="button" className="ui-icon-btn" onClick={() => remove('packs', p.id)} aria-label={`Remove ${p.name}`}>
                    <Trash size={15} aria-hidden="true" />
                  </button>
                </div>
                <input className="ui-input mt-2" value={p.detail} onChange={(e) => setIn('packs', p.id, { detail: e.target.value })} placeholder="What’s included" aria-label="What’s included" />
              </li>
            ))}
          </ul>
          <button type="button" className="ui-btn ui-btn-ghost justify-self-start" onClick={() => add('packs', { name: '', detail: '', price: '' })}>
            <Plus size={14} aria-hidden="true" /> Add package
          </button>
          <Field label="Brands you’ve worked with (comma-separated)">
            <input className="ui-input" value={d.brands} onChange={(e) => patch({ brands: e.target.value })} />
          </Field>
          <Field label="Highlight (optional)">
            <input className="ui-input" value={d.highlight} onChange={(e) => patch({ highlight: e.target.value })} />
          </Field>
        </div>
      </Section>
    </>
  );

  const stat = (label: string, value: string) => (
    <div className="rounded-[0.6em] px-[0.9em] py-[0.7em]" style={{ background: `${c}10` }}>
      <p className="text-[0.72em] font-[700] uppercase tracking-[0.1em] text-[#63636b]">{label}</p>
      <p className="text-[1.5em] font-[850] leading-tight tracking-[-0.02em]" style={{ color: c }}>
        {value}
      </p>
    </div>
  );

  const paper = (
    <div ref={paperRef} className="inv-paper doc-scale doc-a4 flex flex-col overflow-hidden rounded-[0.5rem] border border-line bg-white text-[0.66rem] leading-relaxed text-[#0e0e12] shadow-[var(--shadow-md)] @md:text-[0.74rem]">
      <div className="px-[2.2em] pb-[1.4em] pt-[2em]" style={{ background: `linear-gradient(135deg, ${c}22, ${c}06)` }}>
        <div className="flex items-center gap-[1.2em]">
          <div className="size-[6em] shrink-0 overflow-hidden rounded-full border-[0.25em] border-white bg-[#e7e5e0] shadow-[0_0.3em_1em_rgb(0_0_0/0.12)]">
            {d.photo && (
              // eslint-disable-next-line @next/next/no-img-element -- the visitor's own photo, a local data URL
              <img src={d.photo} alt="" className="size-full object-cover" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[0.75em] font-[800] uppercase tracking-[0.2em]" style={{ color: c }}>
              Media kit {new Date().getFullYear()}
            </p>
            <p className="text-[2.2em] font-[850] leading-[1.05] tracking-[-0.03em]">{d.name || 'Your name'}</p>
            <p className="text-[1em] font-[650] text-[#3f3f46]">{d.handle}</p>
            <p className="mt-[0.2em] text-[0.9em] text-[#52525b]">{[d.niche, d.location, d.languages].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        {d.bio && <p className="mt-[1em] max-w-[44em] text-[0.98em] text-[#27272a]">{d.bio}</p>}
      </div>
      <div className="flex flex-1 flex-col gap-[1.3em] px-[2.2em] py-[1.4em]">
        <div className="grid grid-cols-3 gap-[0.7em]">
          {stat('Total followers', compact(totalFollowers))}
          {stat('Avg. engagement', avgEng === null ? '—' : `${plain(avgEng, 1)}%`)}
          {stat('Avg. views', compact(avgViews))}
        </div>
        <table className="w-full border-collapse text-[0.92em] tabular-nums">
          <thead>
            <tr className="text-left text-[0.8em] uppercase tracking-[0.08em] text-[#63636b]">
              <th className="py-[0.3em] font-[700]">Platform</th>
              <th className="py-[0.3em] text-right font-[700]">Followers</th>
              <th className="py-[0.3em] text-right font-[700]">Avg. views</th>
              <th className="py-[0.3em] text-right font-[700]">Engagement</th>
            </tr>
          </thead>
          <tbody>
            {d.platforms.map((p) => {
              const er = engagement(p);
              return (
                <tr key={p.id} className="border-t border-[rgb(14_14_18/0.08)]">
                  <td className="py-[0.4em]">
                    <span className="font-[700]">{p.name}</span> <span className="text-[#63636b]">{p.handle}</span>
                  </td>
                  <td className="py-[0.4em] text-right font-[650]">{num(p.followers) ? compact(num(p.followers)) : '—'}</td>
                  <td className="py-[0.4em] text-right">{num(p.views) ? compact(num(p.views)) : '—'}</td>
                  <td className="py-[0.4em] text-right">{er === null ? '—' : `${plain(er, 2)}%`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="grid grid-cols-2 gap-[1.6em]">
          <div>
            <p className="mb-[0.5em] text-[0.8em] font-[800] uppercase tracking-[0.1em]" style={{ color: c }}>
              Where they are
            </p>
            <Bars items={d.countries} color={c} />
          </div>
          <div>
            <p className="mb-[0.5em] text-[0.8em] font-[800] uppercase tracking-[0.1em]" style={{ color: c }}>
              Age
            </p>
            <Bars items={d.ages} color={c} />
            {num(d.women) > 0 && (
              <p className="mt-[0.6em] text-[0.88em]">
                <strong>{plain(num(d.women), 0)}%</strong> women · <strong>{plain(Math.max(0, 100 - num(d.women)), 0)}%</strong> men
              </p>
            )}
          </div>
        </div>
        {d.packs.some((p) => p.name) && (
          <div>
            <p className="mb-[0.5em] text-[0.8em] font-[800] uppercase tracking-[0.1em]" style={{ color: c }}>
              Packages
            </p>
            <ul className="grid gap-[0.5em]">
              {d.packs
                .filter((p) => p.name)
                .map((p) => (
                  <li key={p.id} className="flex items-start justify-between gap-[1em] rounded-[0.5em] border border-[rgb(14_14_18/0.1)] px-[0.9em] py-[0.55em]">
                    <div>
                      <p className="font-[750]">{p.name}</p>
                      {p.detail && <p className="text-[0.88em] text-[#52525b]">{p.detail}</p>}
                    </div>
                    <p className="shrink-0 font-[800] tabular-nums">{num(p.price) ? money(num(p.price), d.currency, 0) : 'On request'}</p>
                  </li>
                ))}
            </ul>
          </div>
        )}
        {(brands.length > 0 || d.highlight) && (
          <div>
            {brands.length > 0 && (
              <>
                <p className="mb-[0.5em] text-[0.8em] font-[800] uppercase tracking-[0.1em]" style={{ color: c }}>
                  Brands I’ve worked with
                </p>
                <div className="flex flex-wrap gap-[0.4em]">
                  {brands.map((b) => (
                    <span key={b} className="rounded-full border border-[rgb(14_14_18/0.15)] px-[0.8em] py-[0.15em] font-[650]">
                      {b}
                    </span>
                  ))}
                </div>
              </>
            )}
            {d.highlight && <p className={cx('text-[0.92em] font-[650]', brands.length > 0 && 'mt-[0.8em]')}>★ {d.highlight}</p>}
          </div>
        )}
        <div className="mt-auto flex flex-wrap justify-between gap-[1em] border-t pt-[0.8em] text-[0.92em]" style={{ borderColor: `${c}55` }}>
          <p className="font-[750]">Let’s work together</p>
          <p className="text-[#3f3f46]">{[d.email, d.phone, d.website].filter(Boolean).join('  ·  ')}</p>
        </div>
      </div>
    </div>
  );

  return <DocShell editor={editor} preview={paper} onSample={() => setD(sample())} onPrint={() => printNode(paperRef.current)} previewNote="One A4 page · saved on this device" />;
}
