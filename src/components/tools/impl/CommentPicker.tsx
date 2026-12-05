'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Gift, Loader2, MessageSquare, RotateCcw, TriangleAlert, Trophy } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Field, NumberInput, Panel, ToolFrame, num, plain } from '../kit';
import { shortDate, ytApi, type YtComment, type YtComments } from '../yt-client';

/**
 * YouTube comment picker (D-085): loads up to 3,000 top-level comments of a video and draws random winners with
 * crypto-grade randomness — one entry per person, keyword filter, minimum likes, creator excluded — then shows the
 * winners with links to their comments.
 */

/** Uniform random integer below `max`, from the browser's cryptographic generator. */
function randomBelow(max: number): number {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  let x = 0;
  do {
    crypto.getRandomValues(buf);
    x = buf[0]!;
  } while (x >= limit);
  return x % max;
}

export default function CommentPicker() {
  const [q, setQ] = useState('');
  const [data, setData] = useState<YtComments | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [winners, setWinners] = useState('1');
  const [unique, setUnique] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [minLikes, setMinLikes] = useState('0');
  const [excludeOwner, setExcludeOwner] = useState(true);
  const [picked, setPicked] = useState<YtComment[]>([]);
  const [rolling, setRolling] = useState<string | null>(null);
  const [pickedAt, setPickedAt] = useState('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const load = async (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    setBusy(true);
    setError('');
    setPicked([]);
    try {
      setData(await ytApi<YtComments>('comments', q));
    } catch (err) {
      setData(null);
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const kw = keyword.trim().toLowerCase();
  const eligible = (() => {
    if (!data) return [];
    const seen = new Set<string>();
    return data.comments.filter((c) => {
      if (excludeOwner && c.authorId === data.video.channelId) return false;
      if (kw && !c.text.toLowerCase().includes(kw)) return false;
      if (c.likes < num(minLikes)) return false;
      if (unique) {
        if (seen.has(c.authorId)) return false;
        seen.add(c.authorId);
      }
      return true;
    });
  })();
  const people = data ? new Set(data.comments.map((c) => c.authorId)).size : 0;
  const count = Math.min(Math.max(1, Math.round(num(winners)) || 1), 10, eligible.length);

  const pick = () => {
    if (!eligible.length) return;
    window.clearInterval(timer.current);
    setPicked([]);
    let ticks = 0;
    timer.current = window.setInterval(() => {
      setRolling(eligible[randomBelow(eligible.length)]!.author);
      ticks += 1;
      if (ticks > 18) {
        window.clearInterval(timer.current);
        const pool = [...eligible];
        const chosen: YtComment[] = [];
        while (chosen.length < count && pool.length) chosen.push(pool.splice(randomBelow(pool.length), 1)[0]!);
        setRolling(null);
        setPicked(chosen);
        setPickedAt(new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }));
      }
    }, 70);
  };

  const summary = picked.length
    ? `Winner${picked.length > 1 ? 's' : ''} of the giveaway on “${data?.video.title}”:\n${picked.map((p, i) => `${i + 1}. ${p.author} — “${p.text.slice(0, 120)}”`).join('\n')}\nPicked at random from ${eligible.length} eligible comments on ${pickedAt}.`
    : '';

  return (
    <ToolFrame>
      <form onSubmit={load} className="flex flex-col gap-2 @md:flex-row">
        <input className="ui-input !min-h-[2.75rem] flex-1" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Paste the YouTube video or Shorts link of your giveaway" aria-label="YouTube video link" spellCheck={false} />
        <button type="submit" className="ui-btn !min-h-[2.75rem] justify-center px-5" disabled={busy}>
          {busy ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : <MessageSquare size={15} aria-hidden="true" />} {busy ? 'Loading comments…' : 'Load comments'}
        </button>
      </form>
      {error && (
        <p className="mt-3 flex items-center gap-2 text-[0.82rem] text-[#b91c1c]" role="alert">
          <TriangleAlert size={15} aria-hidden="true" /> {error}
        </p>
      )}
      {!data && !error && <p className="mt-3 text-[0.78rem] text-fg-3">Loads up to 3,000 of the newest top-level comments. Replies are not counted.</p>}
      {data && (
        <div className="mt-4 grid gap-4 @4xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <Panel title="Rules">
            <p className="mb-3 text-[0.78rem] text-fg-2">
              <strong>{plain(data.comments.length, 0)}</strong> comments from <strong>{plain(people, 0)}</strong> people on “{data.video.title}”{data.truncated ? ' — the newest 3,000 were loaded.' : '.'}
            </p>
            <div className="grid gap-3">
              <Field label="Number of winners">
                <NumberInput value={winners} onChange={setWinners} />
              </Field>
              <Field label="Comment must contain (optional)" hint="A keyword or hashtag from your giveaway rules.">
                <input className="ui-input" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
              </Field>
              <Field label="Minimum likes on the comment">
                <NumberInput value={minLikes} onChange={setMinLikes} />
              </Field>
              <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
                <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={unique} onChange={(e) => setUnique(e.target.checked)} />
                One entry per person
              </label>
              <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
                <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={excludeOwner} onChange={(e) => setExcludeOwner(e.target.checked)} />
                Leave out the channel’s own comments
              </label>
              <p className="rounded-[0.6rem] bg-bg px-3 py-2 text-[0.8rem]">
                <strong>{plain(eligible.length, 0)}</strong> eligible {eligible.length === 1 ? 'entry' : 'entries'}
              </p>
              <button type="button" className="ui-btn justify-center" disabled={!eligible.length || rolling !== null} onClick={pick}>
                <Gift size={15} aria-hidden="true" /> {picked.length ? 'Pick again' : `Pick ${count > 1 ? `${count} winners` : 'a winner'}`}
              </button>
            </div>
          </Panel>
          <Panel title={picked.length ? `Winner${picked.length > 1 ? 's' : ''}` : 'The draw'} actions={summary ? <CopyButton text={summary} label="Copy result" ghost /> : undefined}>
            {rolling !== null ? (
              <div className="grid min-h-[14rem] place-items-center text-center" aria-live="polite">
                <p className="text-[1.6rem] font-[800] tracking-[-0.02em]">{rolling}</p>
              </div>
            ) : picked.length ? (
              <ol className="space-y-3" aria-live="polite">
                {picked.map((p, i) => (
                  <li key={p.id} className="flex gap-3 rounded-[0.8rem] border border-line bg-bg p-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#fef3c7] text-[0.8rem] font-[800] text-[#92400e]">{i + 1}</span>
                    {p.avatar && (
                      // eslint-disable-next-line @next/next/no-img-element -- the commenter's YouTube avatar
                      <img src={p.avatar} alt="" className="size-10 shrink-0 rounded-full" referrerPolicy="no-referrer" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2 text-[0.9rem] font-[750]">
                        <Trophy size={14} className="text-[#b45309]" aria-hidden="true" /> {p.author}
                      </p>
                      <p className="mt-1 line-clamp-4 whitespace-pre-line text-[0.82rem] text-fg-2">{p.text}</p>
                      <p className="mt-1 text-[0.7rem] text-fg-3">
                        {shortDate(p.publishedAt)} · {p.likes} likes ·{' '}
                        <a className="underline" href={`https://www.youtube.com/watch?v=${data.video.id}&lc=${p.id}`} target="_blank" rel="noopener noreferrer">
                          open comment
                        </a>
                      </p>
                    </div>
                  </li>
                ))}
                <p className="flex items-center gap-1.5 text-[0.7rem] text-fg-3">
                  <RotateCcw size={12} aria-hidden="true" /> Picked {pickedAt} from {plain(eligible.length, 0)} eligible entries using your browser’s secure random generator.
                </p>
              </ol>
            ) : (
              <div className={cx('grid min-h-[14rem] place-items-center text-center text-[0.85rem] text-fg-3')}>Set the rules, then press “Pick a winner”.</div>
            )}
          </Panel>
        </div>
      )}
    </ToolFrame>
  );
}
