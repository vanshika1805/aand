'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, Search, TriangleAlert } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Panel, ToolFrame, compact, plain } from '../kit';
import { shortDate, ytApi, type YtChannel } from '../yt-client';

/**
 * YouTube channel ID finder (D-085): the UC… channel ID for any @handle, channel link, old /c/ or /user/ link or
 * video link, with the channel's stats, uploads playlist ID and RSS feed address.
 */

const SAMPLE = '@YouTube';

function Row({ label, value, copy }: { label: string; value: string; copy?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-0">
      <dt className="shrink-0 text-[0.78rem] text-fg-2">{label}</dt>
      <dd className="flex min-w-0 items-center gap-2">
        <span className="truncate font-mono text-[0.78rem]">{value || '—'}</span>
        {copy && value && <CopyButton text={value} label="Copy" ghost className="!min-h-0 !px-2 !py-1 text-[0.7rem]" />}
      </dd>
    </div>
  );
}

export default function YouTubeChannelId() {
  const [q, setQ] = useState(SAMPLE);
  const [ch, setCh] = useState<YtChannel | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    ytApi<YtChannel>('channel', SAMPLE)
      .then((c) => alive && setCh(c))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    setBusy(true);
    setError('');
    try {
      setCh(await ytApi<YtChannel>('channel', q));
    } catch (err) {
      setCh(null);
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolFrame>
      <form onSubmit={submit} className="flex flex-col gap-2 @md:flex-row">
        <input className="ui-input !min-h-[2.75rem] flex-1" value={q} onChange={(e) => setQ(e.target.value)} placeholder="@handle, channel link or a link to any of its videos" aria-label="YouTube channel" spellCheck={false} />
        <button type="submit" className="ui-btn !min-h-[2.75rem] justify-center px-5" disabled={busy}>
          {busy ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : <Search size={15} aria-hidden="true" />} Find channel ID
        </button>
      </form>
      {error && (
        <p className="mt-3 flex items-center gap-2 text-[0.82rem] text-[#b91c1c]" role="alert">
          <TriangleAlert size={15} aria-hidden="true" /> {error}
        </p>
      )}
      {ch && (
        <div className={cx('mt-4 grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]', busy && 'opacity-60')}>
          <Panel>
            <div className="flex items-center gap-3">
              {ch.thumbnail && (
                // eslint-disable-next-line @next/next/no-img-element -- the channel's own avatar from YouTube
                <img src={ch.thumbnail} alt="" className="size-16 shrink-0 rounded-full object-cover" referrerPolicy="no-referrer" />
              )}
              <div className="min-w-0">
                <p className="truncate text-[1.05rem] font-[800]">{ch.title}</p>
                <p className="text-[0.78rem] text-fg-3">{ch.handle}</p>
              </div>
            </div>
            <div className="mt-4 rounded-[0.8rem] bg-[color-mix(in_oklab,var(--brand)_10%,#fff)] px-4 py-3">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-fg-3">Channel ID</p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <span className="break-all font-mono text-[1.05rem] font-[750]">{ch.id}</span>
                <CopyButton text={ch.id} label="Copy ID" />
              </div>
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                ['Subscribers', ch.subscribers],
                ['Views', ch.views],
                ['Videos', ch.videos],
              ].map(([k, v]) => (
                <div key={k as string} className="rounded-[0.6rem] bg-bg px-2 py-2">
                  <dt className="text-[0.62rem] uppercase tracking-[0.08em] text-fg-3">{k}</dt>
                  <dd className="text-[0.9rem] font-[800] tabular-nums" title={v === null ? undefined : plain(v as number, 0)}>
                    {v === null ? 'Hidden' : compact(v as number)}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title="Details">
            <dl>
              <Row label="Channel ID" value={ch.id} copy />
              <Row label="Handle" value={ch.handle} copy />
              <Row label="Channel URL" value={`https://www.youtube.com/channel/${ch.id}`} copy />
              <Row label="Uploads playlist ID" value={ch.uploads} copy />
              <Row label="RSS feed" value={`https://www.youtube.com/feeds/videos.xml?channel_id=${ch.id}`} copy />
              <Row label="Created" value={shortDate(ch.publishedAt)} />
              <Row label="Country" value={ch.country} />
            </dl>
            {ch.description && <p className="mt-3 line-clamp-4 text-[0.75rem] text-fg-3">{ch.description}</p>}
          </Panel>
        </div>
      )}
    </ToolFrame>
  );
}
