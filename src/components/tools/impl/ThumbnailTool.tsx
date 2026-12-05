'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, ExternalLink, ImagePlus, Moon, Sun } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx, youtubeId } from '@/lib/utils';
import { Field, Panel, ToolFrame, downloadBlob } from '../kit';

/**
 * YouTube thumbnail downloader + feed preview (D-081). Thumbnails are YouTube's public image URLs, loaded straight
 * from YouTube; the visitor's own thumbnail is read with a local object URL and never uploaded.
 */

const SIZES = [
  { key: 'maxresdefault', label: 'HD', size: '1280 × 720' },
  { key: 'sddefault', label: 'SD', size: '640 × 480' },
  { key: 'hqdefault', label: 'High', size: '480 × 360' },
  { key: 'mqdefault', label: 'Medium', size: '320 × 180' },
  { key: 'default', label: 'Small', size: '120 × 90' },
] as const;

// A campaign video from our portfolio (src/content/work.ts) that has every thumbnail size.
const SAMPLE = 'https://www.youtube.com/watch?v=QD6qA-wmxHk';

function idFrom(input: string): string | null {
  const trimmed = input.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  return youtubeId(trimmed);
}

const thumbUrl = (id: string, key: string) => `https://i.ytimg.com/vi/${id}/${key}.jpg`;

/** YouTube serves a 120×90 grey placeholder when a size doesn't exist. */
function SizeCard({ id, size }: { id: string; size: (typeof SIZES)[number] }) {
  const [missing, setMissing] = useState(false);
  const [busy, setBusy] = useState(false);
  const url = thumbUrl(id, size.key);

  const save = async () => {
    setBusy(true);
    try {
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) throw new Error('fetch failed');
      downloadBlob(`${id}-${size.key}.jpg`, await res.blob());
    } catch {
      // The image host may not allow downloads from another site: open it so it can be saved from the tab.
      window.open(url, '_blank', 'noopener');
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className={cx('ui-panel overflow-hidden', missing && 'opacity-60')}>
      <div className="relative aspect-video bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube image at its exact size */}
        <img
          src={url}
          alt={`Thumbnail ${size.size}`}
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
          onLoad={(e) => size.key !== 'default' && e.currentTarget.naturalWidth === 120 && setMissing(true)}
          onError={() => setMissing(true)}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 p-3">
        <p className="text-[0.78rem]">
          <strong>{size.label}</strong> <span className="text-fg-3">{size.size}</span>
          {missing && <span className="block text-[0.68rem] ui-bad">Not available for this video</span>}
        </p>
        <div className="flex gap-1.5">
          <a className="ui-btn ui-btn-ghost" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${size.label} thumbnail`}>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <button type="button" className="ui-btn" onClick={save} disabled={busy || missing}>
            <Download size={14} aria-hidden="true" /> Save
          </button>
        </div>
      </div>
    </li>
  );
}

type View = 'home' | 'search' | 'mobile';

export default function ThumbnailTool() {
  const [link, setLink] = useState(SAMPLE);
  const id = idFrom(link);

  const [own, setOwn] = useState<string | null>(null);
  const [title, setTitle] = useState('I tried editing a video in 24 hours — here’s what happened');
  const [channel, setChannel] = useState('Your Channel');
  const [view, setView] = useState<View>('home');
  const [dark, setDark] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (own) URL.revokeObjectURL(own);
  }, [own]);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    setOwn(URL.createObjectURL(file));
  };

  // Neighbours in the mock feed: the pasted video plus a few placeholders.
  const neighbours = id ? [thumbUrl(id, 'hqdefault')] : [];
  const yourThumb = own ?? (id ? thumbUrl(id, 'maxresdefault') : null);

  const card = (thumb: string | null, t: string, ch: string, mine: boolean, i: number) => (
    <div key={i} className={cx('min-w-0', view === 'search' && 'flex gap-3')}>
      <div className={cx('relative aspect-video shrink-0 overflow-hidden rounded-[0.6rem] bg-[#888]', view === 'search' && 'w-[46%]', mine && 'ring-2 ring-[var(--brand)] ring-offset-2', dark && mine && 'ring-offset-[#0f0f0f]')}>
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element -- local preview or remote YouTube image
          <img src={thumb} alt={mine ? 'Your thumbnail' : ''} className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-[0.7rem] text-white/80">Video {i + 1}</div>
        )}
        <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 text-[0.6rem] font-semibold text-white">12:48</span>
      </div>
      <div className={cx('flex gap-2', view !== 'search' && 'mt-2')}>
        {view !== 'search' && <span aria-hidden="true" className={cx('size-7 shrink-0 rounded-full', dark ? 'bg-[#3a3a3a]' : 'bg-[#d9d9d9]')} />}
        <div className="min-w-0">
          <p className={cx('line-clamp-2 font-semibold leading-snug', view === 'mobile' ? 'text-[0.78rem]' : 'text-[0.82rem]', dark ? 'text-[#f1f1f1]' : 'text-[#0f0f0f]')}>{t}</p>
          <p className={cx('mt-0.5 text-[0.7rem]', dark ? 'text-[#aaa]' : 'text-[#606060]')}>
            {ch} · 24K views · 2 days ago
          </p>
        </div>
      </div>
    </div>
  );

  const others = [
    { t: 'The editing trick every YouTuber should know in 2026', ch: 'Studio Daily' },
    { t: 'Budget setup tour: everything I use to film', ch: 'Creator Kit' },
    { t: 'Why your thumbnails are not getting clicks', ch: 'Growth Lab' },
  ];

  return (
    <ToolFrame>
      <div className="grid gap-4">
        <Panel title="1 · Get a video’s thumbnail">
          <Field label="YouTube video or Shorts link (or the 11-character video ID)">
            <input className="ui-input" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" spellCheck={false} />
          </Field>
          {link && !id && <p className="mt-2 text-[0.75rem] ui-bad">That doesn’t look like a YouTube video link.</p>}
          {id && (
            <ul className="mt-4 grid gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">
              {SIZES.map((s) => (
                <SizeCard key={`${id}-${s.key}`} id={id} size={s} />
              ))}
            </ul>
          )}
          <p className="mt-3 text-[0.7rem] text-fg-3">Thumbnails belong to the channel that made them — use them for reference, research and commentary.</p>
        </Panel>

        <Panel title="2 · Preview your own thumbnail">
          <div className="grid gap-4 @3xl:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
            <div className="grid content-start gap-3">
              <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={onFile} aria-label="Choose your thumbnail image" />
              <button type="button" className="ui-btn justify-self-start" onClick={() => fileRef.current?.click()}>
                <ImagePlus size={14} aria-hidden="true" /> {own ? 'Change your thumbnail' : 'Upload your thumbnail'}
              </button>
              <Field label={`Title (${title.length}/100)`} hint={title.length > 70 ? 'Long titles are cut in most feeds — put the hook first.' : undefined}>
                <textarea className="ui-input !min-h-[4rem] resize-y" maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} />
              </Field>
              <Field label="Channel name">
                <input className="ui-input" value={channel} onChange={(e) => setChannel(e.target.value)} />
              </Field>
              <div className="flex flex-wrap items-center gap-2">
                <Segmented
                  label="Where to preview"
                  value={view}
                  onChange={setView}
                  options={[
                    { value: 'home', label: 'Home feed' },
                    { value: 'search', label: 'Search' },
                    { value: 'mobile', label: 'Mobile' },
                  ]}
                />
                <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setDark((d) => !d)} aria-pressed={dark}>
                  {dark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />} {dark ? 'Light' : 'Dark'}
                </button>
              </div>
            </div>
            <div className={cx('min-w-0 rounded-[0.85rem] p-4 transition-colors', dark ? 'bg-[#0f0f0f]' : 'bg-white ring-1 ring-line')}>
              <div className={cx(view === 'mobile' ? 'mx-auto grid max-w-[22rem] gap-5' : view === 'search' ? 'grid gap-4' : 'grid gap-5 @lg:grid-cols-2')}>
                {card(yourThumb, title || 'Your title', channel || 'Your channel', true, 0)}
                {others.slice(0, view === 'home' ? 3 : 2).map((o, i) => card(i === 0 ? (neighbours[0] ?? null) : null, o.t, o.ch, false, i + 1))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-[0.7rem] text-fg-3">Your image stays in your browser. The blue ring marks your video.</p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
