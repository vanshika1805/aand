'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, Search, TriangleAlert } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Panel, ToolFrame, compact } from '../kit';
import { isoDuration, shortDate, ytApi, type YtVideo } from '../yt-client';

/**
 * YouTube tag extractor (D-085): the tags, description hashtags and key stats of any public video, from the YouTube
 * Data API through /api/tools/youtube. Tags can be copied one by one or all at once, with YouTube's 500-character
 * budget counted the way YouTube counts it (multi-word tags in quotes, plus the separators).
 */

const SAMPLE = 'https://www.youtube.com/watch?v=QD6qA-wmxHk';

/** YouTube's tag budget: 500 characters, multi-word tags wrapped in quotes, commas between tags. */
function tagChars(tags: string[]) {
  return tags.reduce((sum, t) => sum + t.length + (t.includes(' ') ? 2 : 0), 0) + Math.max(0, tags.length - 1);
}

export default function YouTubeTags() {
  const [q, setQ] = useState(SAMPLE);
  const [video, setVideo] = useState<YtVideo | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async (link: string) => {
    setBusy(true);
    setError('');
    try {
      setVideo(await ytApi<YtVideo>('video', link));
    } catch (e) {
      setVideo(null);
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    let alive = true;
    ytApi<YtVideo>('video', SAMPLE)
      .then((v) => alive && setVideo(v))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (q.trim()) void run(q);
  };

  const chars = video ? tagChars(video.tags) : 0;

  return (
    <ToolFrame>
      <form onSubmit={submit} className="flex flex-col gap-2 @md:flex-row">
        <input className="ui-input !min-h-[2.75rem] flex-1" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Paste a YouTube video or Shorts link" aria-label="YouTube video link" spellCheck={false} />
        <button type="submit" className="ui-btn !min-h-[2.75rem] justify-center px-5" disabled={busy}>
          {busy ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : <Search size={15} aria-hidden="true" />} Get tags
        </button>
      </form>
      {error && (
        <p className="mt-3 flex items-center gap-2 text-[0.82rem] text-[#b91c1c]" role="alert">
          <TriangleAlert size={15} aria-hidden="true" /> {error}
        </p>
      )}
      {video && (
        <div className={cx('mt-4 grid gap-4 @4xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]', busy && 'opacity-60')}>
          <Panel>
            {video.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail
              <img src={video.thumbnail} alt="" className="aspect-video w-full rounded-[0.6rem] object-cover" />
            )}
            <p className="mt-3 text-[0.92rem] font-[750] leading-snug">{video.title}</p>
            <p className="mt-1 text-[0.75rem] text-fg-3">
              {video.channelTitle} · {shortDate(video.publishedAt)}
              {video.duration && ` · ${isoDuration(video.duration)}`}
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                ['Views', video.views],
                ['Likes', video.likes],
                ['Comments', video.comments],
              ].map(([k, v]) => (
                <div key={k as string} className="rounded-[0.6rem] bg-bg px-2 py-2">
                  <dt className="text-[0.62rem] uppercase tracking-[0.08em] text-fg-3">{k}</dt>
                  <dd className="text-[0.95rem] font-[800] tabular-nums">{v === null ? '—' : compact(v as number)}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <div className="grid content-start gap-4">
            <Panel title={`Tags (${video.tags.length})`} actions={video.tags.length ? <CopyButton text={video.tags.join(', ')} label="Copy all tags" /> : undefined}>
              {video.tags.length ? (
                <>
                  <ul className="flex flex-wrap gap-1.5">
                    {video.tags.map((t) => (
                      <li key={t}>
                        <button type="button" className="ui-chip !normal-case hover:border-[var(--brand-ink)]" title="Copy this tag" onClick={() => void navigator.clipboard?.writeText(t)}>
                          {t}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className={cx('mt-3 text-[0.72rem]', chars > 500 ? 'ui-bad' : 'text-fg-3')}>{chars} of 500 characters used. Click a tag to copy it.</p>
                </>
              ) : (
                <p className="text-[0.82rem] text-fg-2">This video has no tags. Many creators skip them — YouTube says tags play a minimal role compared with the title, thumbnail and description.</p>
              )}
            </Panel>
            <Panel title={`Hashtags in the description (${video.hashtags.length})`} actions={video.hashtags.length ? <CopyButton text={video.hashtags.join(' ')} label="Copy" ghost /> : undefined}>
              {video.hashtags.length ? (
                <ul className="flex flex-wrap gap-1.5">
                  {video.hashtags.map((h) => (
                    <li key={h} className="ui-chip !normal-case">
                      {h}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[0.82rem] text-fg-2">No hashtags in the description.</p>
              )}
            </Panel>
            {video.description && (
              <details className="ui-panel p-4 text-[0.8rem]">
                <summary className="cursor-pointer text-sm font-[750]">Description</summary>
                <p className="mt-2 max-h-72 overflow-y-auto whitespace-pre-line text-fg-2">{video.description}</p>
              </details>
            )}
          </div>
        </div>
      )}
    </ToolFrame>
  );
}
