'use client';

import { useState } from 'react';
import { cx } from '@/lib/utils';
import { CopyButton, Field, Panel, ToolFrame } from '../kit';

const PRESETS = [
  { label: 'WhatsApp', source: 'whatsapp', medium: 'social' },
  { label: 'Instagram bio', source: 'instagram', medium: 'social', content: 'bio-link' },
  { label: 'Instagram ad', source: 'instagram', medium: 'paid-social' },
  { label: 'YouTube description', source: 'youtube', medium: 'video' },
  { label: 'Creator / influencer', source: 'youtube', medium: 'influencer' },
  { label: 'Email newsletter', source: 'newsletter', medium: 'email' },
  { label: 'Google Ads', source: 'google', medium: 'cpc' },
  { label: 'QR code on print', source: 'print', medium: 'qr' },
] as const;

/** Lowercase, hyphens for spaces, no characters that break reports. */
const clean = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-_.+]/g, '');

export default function UtmBuilder() {
  const [url, setUrl] = useState('https://example.com/diwali-sale');
  const [source, setSource] = useState('instagram');
  const [medium, setMedium] = useState('social');
  const [campaign, setCampaign] = useState('Diwali Sale 2026');
  const [term, setTerm] = useState('');
  const [content, setContent] = useState('');

  let tagged = '';
  let error = '';
  try {
    const u = new URL(url.trim());
    const set = (k: string, v: string) => (clean(v) ? u.searchParams.set(k, clean(v)) : u.searchParams.delete(k));
    set('utm_source', source);
    set('utm_medium', medium);
    set('utm_campaign', campaign);
    set('utm_term', term);
    set('utm_content', content);
    tagged = u.toString();
  } catch {
    error = url.trim() ? 'Enter a full address starting with https://' : '';
  }
  const missing = [!clean(source) && 'source', !clean(medium) && 'medium', !clean(campaign) && 'campaign'].filter(Boolean);

  return (
    <ToolFrame>
      <div className="grid gap-4">
        <Panel title="Presets">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={cx('ui-chip !px-3 !py-1.5 !text-[0.75rem] hover:!bg-[var(--surface)]', source === p.source && medium === p.medium && '!bg-[var(--brand-ink)] !text-white')}
                onClick={() => {
                  setSource(p.source);
                  setMedium(p.medium);
                  setContent('content' in p ? p.content : '');
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </Panel>
        <div className="grid gap-4 @3xl:grid-cols-2">
          <Panel title="Link details">
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label="Page address" className="@md:col-span-2">
                <input className="ui-input" value={url} onChange={(e) => setUrl(e.target.value)} spellCheck={false} aria-invalid={Boolean(error) || undefined} />
              </Field>
              <Field label="Source (utm_source) *" hint="Where: instagram, google, newsletter">
                <input className="ui-input" value={source} onChange={(e) => setSource(e.target.value)} />
              </Field>
              <Field label="Medium (utm_medium) *" hint="What kind: social, cpc, email, influencer">
                <input className="ui-input" value={medium} onChange={(e) => setMedium(e.target.value)} />
              </Field>
              <Field label="Campaign (utm_campaign) *" className="@md:col-span-2">
                <input className="ui-input" value={campaign} onChange={(e) => setCampaign(e.target.value)} />
              </Field>
              <Field label="Term (utm_term)" hint="Paid keyword, optional">
                <input className="ui-input" value={term} onChange={(e) => setTerm(e.target.value)} />
              </Field>
              <Field label="Content (utm_content)" hint="Which post, creator or button">
                <input className="ui-input" value={content} onChange={(e) => setContent(e.target.value)} />
              </Field>
            </div>
          </Panel>
          <Panel title="Your tagged link">
            {error ? (
              <p className="ui-bad text-[0.8rem]">{error}</p>
            ) : (
              <>
                <p className="break-all rounded-[0.7rem] border border-line bg-bg p-3 font-mono text-[0.78rem]">{tagged}</p>
                {missing.length > 0 && <p className="mt-2 text-[0.72rem] ui-text-amber">Add {missing.join(', ')} — Google Analytics needs all three to report the campaign.</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  <CopyButton text={tagged} label="Copy link" />
                </div>
                <dl className="mt-4 grid gap-1 text-[0.75rem]">
                  {[
                    ['Source', clean(source)],
                    ['Medium', clean(medium)],
                    ['Campaign', clean(campaign)],
                    ['Term', clean(term)],
                    ['Content', clean(content)],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-3">
                        <dt className="text-fg-3">{k}</dt>
                        <dd className="font-mono">{v}</dd>
                      </div>
                    ))}
                </dl>
                <p className="mt-3 text-[0.7rem] text-fg-3">Values are lowercased with hyphens so reports don’t split “Instagram” and “instagram”.</p>
              </>
            )}
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
