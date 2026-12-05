'use client';

import { useState } from 'react';
import { Download, Plus, Trash, TriangleAlert } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Field, Panel, ToolFrame, downloadText } from '../kit';

/**
 * robots.txt & llms.txt generator (D-082). robots.txt: paths, sitemaps, presets and per-crawler control over AI
 * bots — search/answer bots kept separate from training bots, so a site can stay visible in AI search while
 * opting out of training. llms.txt: the markdown site map proposed at llmstxt.org.
 */

interface Bot {
  ua: string;
  owner: string;
  purpose: 'search' | 'training' | 'user';
  note: string;
}

const BOTS: Bot[] = [
  { ua: 'OAI-SearchBot', owner: 'OpenAI', purpose: 'search', note: 'Shows your pages in ChatGPT search answers' },
  { ua: 'ChatGPT-User', owner: 'OpenAI', purpose: 'user', note: 'Fetches a page when a ChatGPT user asks for it' },
  { ua: 'GPTBot', owner: 'OpenAI', purpose: 'training', note: 'Collects pages to train OpenAI models' },
  { ua: 'Claude-SearchBot', owner: 'Anthropic', purpose: 'search', note: 'Indexes pages for Claude’s search results' },
  { ua: 'Claude-User', owner: 'Anthropic', purpose: 'user', note: 'Fetches a page when a Claude user asks for it' },
  { ua: 'ClaudeBot', owner: 'Anthropic', purpose: 'training', note: 'Collects pages to train Claude models' },
  { ua: 'PerplexityBot', owner: 'Perplexity', purpose: 'search', note: 'Indexes pages for Perplexity answers' },
  { ua: 'Perplexity-User', owner: 'Perplexity', purpose: 'user', note: 'Fetches a page for a Perplexity user' },
  { ua: 'Google-Extended', owner: 'Google', purpose: 'training', note: 'Gemini training and grounding — does not affect Google Search' },
  { ua: 'Applebot-Extended', owner: 'Apple', purpose: 'training', note: 'Apple AI training — does not affect Siri or Spotlight search' },
  { ua: 'meta-externalagent', owner: 'Meta', purpose: 'training', note: 'Collects pages to train Meta AI models' },
  { ua: 'Amazonbot', owner: 'Amazon', purpose: 'search', note: 'Alexa and Amazon answers' },
  { ua: 'CCBot', owner: 'Common Crawl', purpose: 'training', note: 'Open web archive widely used to train AI models' },
  { ua: 'Bytespider', owner: 'ByteDance', purpose: 'training', note: 'ByteDance (TikTok) AI training' },
];

type Preset = 'open' | 'no-training' | 'no-ai' | 'staging';

const PURPOSE_LABEL = { search: 'AI search', user: 'User fetch', training: 'Training' };

function blockedFor(preset: Preset): string[] {
  if (preset === 'no-training') return BOTS.filter((b) => b.purpose === 'training').map((b) => b.ua);
  if (preset === 'no-ai') return BOTS.map((b) => b.ua);
  return [];
}

function RobotsTool() {
  const [site, setSite] = useState('https://www.example.com');
  const [disallow, setDisallow] = useState('/admin/\n/cart/\n/checkout/\n/search?');
  const [allow, setAllow] = useState('');
  const [sitemaps, setSitemaps] = useState('/sitemap.xml');
  const [preset, setPreset] = useState<Preset>('no-training');
  const [blocked, setBlocked] = useState<string[]>(blockedFor('no-training'));
  const [delay, setDelay] = useState('');

  const base = site.trim().replace(/\/+$/, '');
  const list = (s: string) =>
    s
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean);
  const staging = preset === 'staging';
  const out: string[] = [`# robots.txt for ${base || 'your site'}`, ''];
  out.push('User-agent: *');
  if (staging) out.push('Disallow: /');
  else {
    for (const a of list(allow)) out.push(`Allow: ${a}`);
    const d = list(disallow);
    if (d.length) for (const x of d) out.push(`Disallow: ${x}`);
    else out.push('Disallow:');
    if (delay.trim()) out.push(`Crawl-delay: ${delay.trim()}`);
  }
  const blockedBots = staging ? [] : BOTS.filter((b) => blocked.includes(b.ua));
  if (blockedBots.length) {
    out.push('', '# AI crawlers you have opted out of');
    for (const b of blockedBots) out.push(`User-agent: ${b.ua}`);
    out.push('Disallow: /');
  }
  const maps = list(sitemaps);
  if (maps.length && !staging) {
    out.push('');
    for (const m of maps) out.push(`Sitemap: ${/^https?:\/\//i.test(m) ? m : `${base}${m.startsWith('/') ? '' : '/'}${m}`}`);
  }
  const text = `${out.join('\n')}\n`;

  const warnings: string[] = [];
  if (staging) warnings.push('This blocks every search engine from the whole site. Use it only for staging or private sites.');
  if (list(disallow).includes('/')) warnings.push('“Disallow: /” for all crawlers removes the whole site from Google. Remove it unless that is what you want.');
  if (list(disallow).some((p) => !p.startsWith('/') && !p.startsWith('*'))) warnings.push('Paths should start with “/”, for example /admin/.');
  if (blocked.some((ua) => BOTS.find((b) => b.ua === ua)?.purpose === 'search')) warnings.push('You are blocking an AI search bot: your pages won’t be cited in that assistant’s answers.');
  if (delay.trim()) warnings.push('Google ignores Crawl-delay; Bing and some other crawlers respect it.');
  if (maps.length && !/^https?:\/\//i.test(base) && maps.some((m) => !/^https?:\/\//i.test(m))) warnings.push('Sitemap lines need a full URL — enter your website address above.');

  return (
    <div className="grid gap-4 @4xl:grid-cols-2">
      <div className="grid content-start gap-4">
        <Panel title="Your site">
          <div className="grid gap-3">
            <Field label="Website address">
              <input className="ui-input" value={site} onChange={(e) => setSite(e.target.value)} spellCheck={false} />
            </Field>
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Start from</span>
              <div className="ui-seg" role="group" aria-label="Preset">
                {(
                  [
                    ['open', 'Allow all'],
                    ['no-training', 'Block AI training'],
                    ['no-ai', 'Block all AI bots'],
                    ['staging', 'Block everything'],
                  ] as const
                ).map(([k, l]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={preset === k}
                    onClick={() => {
                      setPreset(k);
                      setBlocked(blockedFor(k));
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Keep crawlers out of (one path per line)" hint="Admin, cart, checkout, internal search, thank-you pages.">
              <textarea className="ui-input !min-h-[5rem] resize-y font-mono text-[0.78rem]" value={disallow} onChange={(e) => setDisallow(e.target.value)} disabled={staging} spellCheck={false} />
            </Field>
            <Field label="Always allow (optional)" hint="Exceptions inside a blocked folder, e.g. /admin/admin-ajax.php">
              <textarea className="ui-input !min-h-[3rem] resize-y font-mono text-[0.78rem]" value={allow} onChange={(e) => setAllow(e.target.value)} disabled={staging} spellCheck={false} />
            </Field>
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label="Sitemaps (one per line)">
                <textarea className="ui-input !min-h-[3rem] resize-y font-mono text-[0.78rem]" value={sitemaps} onChange={(e) => setSitemaps(e.target.value)} spellCheck={false} />
              </Field>
              <Field label="Crawl-delay seconds (optional)">
                <input className="ui-input" inputMode="numeric" value={delay} onChange={(e) => setDelay(e.target.value.replace(/[^0-9.]/g, ''))} />
              </Field>
            </div>
          </div>
        </Panel>
        <Panel title="AI crawlers" actions={<span className="text-[0.7rem] text-fg-3">{blocked.length} blocked</span>}>
          <ul className="divide-y divide-[var(--line)]">
            {BOTS.map((b) => {
              const on = !blocked.includes(b.ua);
              return (
                <li key={b.ua} className="flex items-center gap-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-[0.8rem] font-[700]">
                      <code className="font-mono">{b.ua}</code>
                      <span className={cx('rounded-full px-2 py-0.5 text-[0.62rem] font-[700]', b.purpose === 'training' ? 'bg-[#fef3c7] text-[#92400e]' : b.purpose === 'search' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#e0f2fe] text-[#075985]')}>{PURPOSE_LABEL[b.purpose]}</span>
                    </p>
                    <p className="text-[0.7rem] text-fg-3">
                      {b.owner} · {b.note}
                    </p>
                  </div>
                  <label className="flex shrink-0 items-center gap-1.5 text-[0.72rem] font-semibold">
                    <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={on} disabled={staging} onChange={(e) => setBlocked((x) => (e.target.checked ? x.filter((y) => y !== b.ua) : [...x, b.ua]))} />
                    {on ? 'Allowed' : 'Blocked'}
                  </label>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[0.68rem] text-fg-3">robots.txt is a request: the major AI companies say their bots follow it, but it is not enforced. Blocking Google-Extended or Applebot-Extended does not remove you from Google Search or Apple search.</p>
        </Panel>
      </div>
      <div className="grid content-start gap-4">
        <Panel title="robots.txt" actions={<CopyButton text={text} label="Copy" />}>
          <pre className="max-h-[32rem] overflow-auto whitespace-pre rounded-[0.6rem] bg-[#0e0e12] p-3 text-[0.72rem] leading-relaxed text-[#e4e4e7]">{text}</pre>
          <button type="button" className="ui-btn mt-3" onClick={() => downloadText('robots.txt', text)}>
            <Download size={14} aria-hidden="true" /> Download robots.txt
          </button>
          <p className="mt-2 text-[0.7rem] text-fg-3">Upload it to the root of your domain so it opens at {base || 'https://yoursite.com'}/robots.txt.</p>
        </Panel>
        {warnings.length > 0 && (
          <Panel title="Check before you publish">
            <ul className="space-y-1.5 text-[0.78rem]">
              {warnings.map((w) => (
                <li key={w} className="flex gap-2 text-[#92400e]">
                  <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {w}
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </div>
  );
}

interface Link {
  id: number;
  title: string;
  url: string;
  note: string;
}
interface LSection {
  id: number;
  name: string;
  links: Link[];
}

function LlmsTool() {
  const [name, setName] = useState('Example Technologies');
  const [summary, setSummary] = useState('Example Technologies builds billing, inventory and POS software for small businesses in India, with GST invoicing, UPI payments and Tally sync.');
  const [details, setDetails] = useState('- Based in Lucknow, India; serves customers across India.\n- Plans start at ₹999 a month; a free 14-day trial is available.\n- Support: support@example.com, Monday to Saturday, 9 am – 7 pm IST.');
  const [sections, setSections] = useState<LSection[]>([
    {
      id: 1,
      name: 'Products',
      links: [
        { id: 11, title: 'GST billing software', url: 'https://www.example.com/billing', note: 'GST invoices, e-invoicing and e-way bills' },
        { id: 12, title: 'Inventory software', url: 'https://www.example.com/inventory', note: 'Stock across warehouses with barcode scanning' },
      ],
    },
    {
      id: 2,
      name: 'Docs',
      links: [
        { id: 21, title: 'Getting started', url: 'https://www.example.com/docs/start', note: 'Set up your company and first invoice' },
        { id: 22, title: 'Pricing', url: 'https://www.example.com/pricing', note: '' },
      ],
    },
    { id: 3, name: 'Optional', links: [{ id: 31, title: 'Blog', url: 'https://www.example.com/blog', note: 'Guides on GST and small-business accounting' }] },
  ]);
  const [nextId, setNextId] = useState(100);
  const setSection = (id: number, p: Partial<LSection>) => setSections((ss) => ss.map((s) => (s.id === id ? { ...s, ...p } : s)));
  const setLink = (sid: number, lid: number, p: Partial<Link>) => setSections((ss) => ss.map((s) => (s.id === sid ? { ...s, links: s.links.map((l) => (l.id === lid ? { ...l, ...p } : l)) } : s)));

  const md = [
    `# ${name || 'Your site'}`,
    '',
    summary.trim() ? `> ${summary.trim().replace(/\n+/g, ' ')}` : '',
    summary.trim() ? '' : '',
    details.trim(),
    details.trim() ? '' : '',
    ...sections.flatMap((s) => {
      const links = s.links.filter((l) => l.title && l.url);
      if (!s.name || !links.length) return [];
      return [`## ${s.name}`, '', ...links.map((l) => `- [${l.title}](${l.url})${l.note ? `: ${l.note}` : ''}`), ''];
    }),
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
  const text = `${md.trim()}\n`;

  return (
    <div className="grid gap-4 @4xl:grid-cols-2">
      <div className="grid content-start gap-4">
        <Panel title="About the site">
          <div className="grid gap-3">
            <Field label="Site or company name">
              <input className="ui-input" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="One-paragraph summary" hint="What you do, for whom, where. Shown as the quote under the title.">
              <textarea className="ui-input !min-h-[4rem] resize-y" value={summary} onChange={(e) => setSummary(e.target.value)} />
            </Field>
            <Field label="Key facts (optional)" hint="Prices, location, contact — the facts you want AI assistants to get right.">
              <textarea className="ui-input !min-h-[4.5rem] resize-y" value={details} onChange={(e) => setDetails(e.target.value)} />
            </Field>
          </div>
        </Panel>
        <Panel title="Sections and links">
          <div className="space-y-3">
            {sections.map((s) => (
              <div key={s.id} className="rounded-[0.7rem] border border-line bg-bg p-3">
                <div className="flex items-end gap-2">
                  <Field label="Section heading" className="flex-1" hint={s.name === 'Optional' ? '“Optional” marks links an assistant can skip when short on space.' : undefined}>
                    <input className="ui-input font-[650]" value={s.name} onChange={(e) => setSection(s.id, { name: e.target.value })} />
                  </Field>
                  <button type="button" className="ui-icon-btn" onClick={() => setSections((ss) => ss.filter((x) => x.id !== s.id))} aria-label={`Remove section ${s.name}`}>
                    <Trash size={15} aria-hidden="true" />
                  </button>
                </div>
                <ul className="mt-2 space-y-2">
                  {s.links.map((l) => (
                    <li key={l.id} className="grid gap-2 rounded-[0.6rem] bg-surface p-2 @md:grid-cols-[1fr_1.3fr_auto]">
                      <input className="ui-input" value={l.title} onChange={(e) => setLink(s.id, l.id, { title: e.target.value })} placeholder="Page title" aria-label="Page title" />
                      <input className="ui-input font-mono text-[0.75rem]" value={l.url} onChange={(e) => setLink(s.id, l.id, { url: e.target.value })} placeholder="https://" aria-label="URL" spellCheck={false} />
                      <button type="button" className="ui-icon-btn" onClick={() => setSection(s.id, { links: s.links.filter((x) => x.id !== l.id) })} aria-label={`Remove ${l.title || 'link'}`}>
                        <Trash size={15} aria-hidden="true" />
                      </button>
                      <input className="ui-input @md:col-span-3" value={l.note} onChange={(e) => setLink(s.id, l.id, { note: e.target.value })} placeholder="What the page covers (optional)" aria-label="Description" />
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="ui-btn ui-btn-ghost mt-2"
                  onClick={() => {
                    setSection(s.id, { links: [...s.links, { id: nextId, title: '', url: '', note: '' }] });
                    setNextId((x) => x + 1);
                  }}
                >
                  <Plus size={14} aria-hidden="true" /> Add link
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="ui-btn mt-3"
            onClick={() => {
              setSections((ss) => [...ss, { id: nextId, name: 'New section', links: [{ id: nextId + 1, title: '', url: '', note: '' }] }]);
              setNextId((x) => x + 2);
            }}
          >
            <Plus size={14} aria-hidden="true" /> Add section
          </button>
        </Panel>
      </div>
      <div className="grid content-start gap-4">
        <Panel title="llms.txt" actions={<CopyButton text={text} label="Copy" />}>
          <pre className="max-h-[34rem] overflow-auto whitespace-pre-wrap rounded-[0.6rem] bg-[#0e0e12] p-3 text-[0.72rem] leading-relaxed text-[#e4e4e7]">{text}</pre>
          <button type="button" className="ui-btn mt-3" onClick={() => downloadText('llms.txt', text, 'text/markdown')}>
            <Download size={14} aria-hidden="true" /> Download llms.txt
          </button>
          <p className="mt-2 text-[0.7rem] text-fg-3">Upload it to your domain’s root so it opens at /llms.txt. It is a proposed standard (llmstxt.org): some AI tools read it, and it costs nothing to add.</p>
        </Panel>
      </div>
    </div>
  );
}

export default function RobotsGenerator({ mode }: { mode: string }) {
  return <ToolFrame>{mode === 'llms' ? <LlmsTool /> : <RobotsTool />}</ToolFrame>;
}
