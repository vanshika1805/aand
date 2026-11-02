'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCheck, Copy, FileText, RotateCcw, Send, Sparkles } from 'lucide-react';
import type { GenerateSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { inr, inr2, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * Generate engine (D-053): the AI drafts a WhatsApp message or a document from a source (an enquiry,
 * yesterday's numbers) and a few choices; lines appear as they are written, and a person approves before
 * anything is sent. Scripted — the drafts are prepared, not generated live.
 */

function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
}

export default function GenerateEngine({ skin, slug }: EngineProps<GenerateSkin>) {
  const brand = useBrandName('Your Business');
  const [choice, setChoice] = useState<Record<string, string>>(() => Object.fromEntries(skin.inputs.map((i) => [i.id, i.options[0]!])));
  const [shown, setShown] = useState(-1);
  const [approved, setApproved] = useState(false);
  const [toast, showToast] = useToast();
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (_, key: string) => (key === 'brand' ? brand : (choice[key] ?? '')));
  const key = skin.output.linesBy ? choice[skin.output.linesBy]! : 'default';
  const lines = (skin.output.lines[key] ?? skin.output.lines.default ?? []).map(fill);
  const items = skin.output.items ?? [];
  const discountPct = parseFloat(choice.discount ?? '0') || 0;
  const subtotal = items.reduce((s, i) => s + i.qty * i.rate, 0);
  const discount = Math.round((subtotal * discountPct) / 100);
  const taxable = subtotal - discount;
  const gst = skin.output.gst ? (taxable * skin.output.gst) / 100 : 0;
  const total = taxable + gst;
  const steps = lines.length + (items.length ? 1 : 0);
  const done = shown >= steps;

  const run = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setApproved(false);
    setShown(0);
    for (let i = 1; i <= steps; i++) timers.current.push(window.setTimeout(() => setShown(i), 350 + i * 380));
  };

  const pick = (id: string, value: string) => {
    setChoice((c) => ({ ...c, [id]: value }));
    if (shown >= 0) setShown(steps);
  };

  const body = (
    <div className="space-y-1.5" aria-live="polite">
      {lines.map((line, i) =>
        i < shown || done ? (
          line.startsWith('- ') ? (
            <p key={i} className="ui-pop flex gap-1.5">
              <span aria-hidden="true">•</span>
              <span>{rich(line.slice(2))}</span>
            </p>
          ) : (
            <p key={i} className={cx('ui-pop', i === 0 && 'font-semibold')}>
              {rich(line)}
            </p>
          )
        ) : null,
      )}
      {items.length > 0 && (shown > lines.length || done) && (
        <table className="ui-pop mt-2 w-full text-left text-[0.72rem]">
          <thead>
            <tr className="border-b border-line text-[0.64rem] uppercase tracking-[0.06em] text-fg-3">
              <th scope="col" className="py-1.5 font-semibold">
                Item
              </th>
              <th scope="col" className="py-1.5 text-right font-semibold">
                Qty
              </th>
              <th scope="col" className="py-1.5 text-right font-semibold">
                Rate
              </th>
              <th scope="col" className="py-1.5 text-right font-semibold">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.name} className="border-b border-line">
                <td className="py-1.5">{i.name}</td>
                <td className="whitespace-nowrap py-1.5 pl-2 text-right tabular-nums">
                  {i.qty} {i.unit}
                </td>
                <td className="whitespace-nowrap py-1.5 pl-2 text-right tabular-nums">{inr(i.rate)}</td>
                <td className="whitespace-nowrap py-1.5 pl-2 text-right tabular-nums">{inr(i.qty * i.rate)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="text-[0.74rem]">
            {discount > 0 && (
              <tr>
                <td colSpan={3} className="pt-1.5 text-right text-fg-3">
                  Discount {discountPct}%
                </td>
                <td className="whitespace-nowrap pt-1.5 pl-3 text-right tabular-nums">−{inr(discount)}</td>
              </tr>
            )}
            {skin.output.gst ? (
              <tr>
                <td colSpan={3} className="pt-1 text-right text-fg-3">
                  GST {skin.output.gst}%
                </td>
                <td className="whitespace-nowrap pt-1 pl-3 text-right tabular-nums">{inr2(gst)}</td>
              </tr>
            ) : null}
            <tr className="font-[800]">
              <td colSpan={3} className="pt-1 text-right">
                Total
              </td>
              <td className="whitespace-nowrap pt-1 pl-3 text-right tabular-nums">{inr(Math.round(total))}</td>
            </tr>
          </tfoot>
        </table>
      )}
      {shown >= 0 && !done && (
        <p className="ui-typing pt-1">
          <span className="sr-only">Writing…</span>
          <span />
          <span />
          <span />
        </p>
      )}
      {done && skin.output.footer && <p className="ui-pop pt-2 text-[0.68rem] text-fg-3">{fill(skin.output.footer)}</p>}
    </div>
  );

  // Narrow frames grow with the draft; wide ones keep a fixed height and the draft scrolls
  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg @3xl:h-[40rem]">
      <div className="grid grid-cols-1 gap-3 p-4 @3xl:h-full @3xl:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="flex min-h-0 flex-col gap-3" aria-label="What the AI starts from">
          <div>
            <h3 className="text-[0.95rem] font-[800]">{skin.title}</h3>
            <p className="text-[0.72rem] text-fg-3">{skin.hint}</p>
          </div>
          <div data-lenis-prevent className="ui-panel ui-scroll max-h-40 p-3 text-[0.72rem] @3xl:max-h-none">
            <p className="t-label text-fg-3">{skin.source.label}</p>
            <div className="mt-1.5 space-y-1 text-fg-2">
              {skin.source.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
          {skin.inputs.map((input) => (
            <div key={input.id}>
              <p className="mb-1 text-[0.7rem] font-semibold text-fg-2">{input.label}</p>
              <Segmented label={input.label} value={choice[input.id]!} onChange={(v) => pick(input.id, v)} options={input.options.map((o) => ({ value: o, label: o }))} />
            </div>
          ))}
          <button type="button" className="ui-btn" onClick={run} disabled={shown >= 0 && !done}>
            {done ? <RotateCcw size={13} aria-hidden="true" /> : <Sparkles size={13} aria-hidden="true" />} {done ? 'Write it again' : skin.button}
          </button>
          <AddOnStrip slug={slug} />
        </aside>

        <div data-lenis-prevent className="ui-scroll min-h-0">
          {shown < 0 ? (
            <div className="grid h-full min-h-[16rem] place-items-center rounded-xl border border-dashed border-line p-6 text-center text-[0.8rem] text-fg-3">
              <span>
                <Sparkles size={18} className="mx-auto mb-2 text-[var(--brand-ink)]" aria-hidden="true" />
                Choose the options and press “{skin.button}”. The draft appears here for a person to check.
              </span>
            </div>
          ) : skin.format === 'message' ? (
            <div className="mx-auto flex h-full max-w-md flex-col rounded-2xl bg-[#efeae2] p-3">
              <p className="mb-2 text-center text-[0.64rem] text-fg-3">WhatsApp · to {fill('{brand}')} owner</p>
              <div className="ml-auto max-w-[92%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2.5 text-[0.76rem] leading-relaxed shadow-[0_1px_0_rgb(0_0_0/0.08)]">
                {body}
                {done && <CheckCheck size={13} className="ml-auto mt-1 text-[#0284c7]" aria-hidden="true" />}
              </div>
            </div>
          ) : (
            <article className="mx-auto max-w-xl rounded-lg border border-line bg-white p-5 text-[0.76rem] leading-relaxed shadow-[var(--shadow-sm)]">
              <header className="mb-3 flex items-start justify-between gap-3 border-b-2 border-[var(--brand)] pb-3">
                <p className="text-[0.95rem] font-[800]">{brand}</p>
                <p className="flex items-center gap-1 text-[0.74rem] font-[800] uppercase tracking-[0.08em] text-[var(--brand-ink)]">
                  <FileText size={13} aria-hidden="true" /> {fill(skin.output.title)}
                </p>
              </header>
              {body}
            </article>
          )}
          {done && (
            <div className="ui-pop mx-auto mt-3 flex max-w-xl flex-wrap items-center justify-center gap-2">
              {approved ? (
                <p className="flex items-center gap-1.5 text-[0.78rem] font-semibold ui-text-green">
                  <CheckCheck size={15} aria-hidden="true" /> {skin.sentLabel ?? 'Approved and sent'}
                </p>
              ) : (
                skin.actions.map((a, i) => (
                  <button
                    key={a.label}
                    type="button"
                    className={cx('ui-btn', i > 0 && 'ui-btn-ghost')}
                    onClick={() => {
                      if (i === 0) setApproved(true);
                      showToast(fill(a.toast));
                    }}
                  >
                    {i === 0 ? <Send size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />} {a.label}
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
