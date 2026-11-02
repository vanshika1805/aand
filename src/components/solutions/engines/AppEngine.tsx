'use client';

import { useState } from 'react';
import { ArrowLeft, Check, CircleDot, Minus, Navigation, Package, Plus, Search } from 'lucide-react';
import type { AppSkin } from '@/content/solutions/skins';
import { palette } from '@/content/solutions/palette';
import { PhoneShell } from '@/components/prototypes/Frames';
import { inr } from '@/components/prototypes/hooks';
import { cx } from '@/lib/utils';
import { itemIcon } from './item-icons';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * App engine (D-053): a customer app — pick from a list, choose a slot, check out, follow the job live —
 * beside the partner's app (rider, technician, doctor) whose taps move the customer's tracking along.
 */

type Screen = 'list' | 'slots' | 'checkout' | 'track' | 'finish';

export default function AppEngine({ skin, slug }: EngineProps<AppSkin>) {
  const app = useBrandName(skin.app);
  const [screen, setScreen] = useState<Screen>('list');
  const [qty, setQty] = useState<Record<string, number>>({});
  const [slot, setSlot] = useState<string | null>(null);
  const [payWith, setPayWith] = useState(skin.checkout.pay[0]!);
  const [step, setStep] = useState(0);

  const picked = skin.list.items.filter((i) => (qty[i.id] ?? 0) > 0);
  const itemsTotal = picked.reduce((s, i) => s + i.price * (qty[i.id] ?? 0), 0);
  const total = itemsTotal + skin.checkout.fees.reduce((s, f) => s + f.amount, 0);
  const steps = skin.track.steps;
  const finished = step >= steps.length - 1;

  const set = (id: string, d: number) =>
    setQty((q) => {
      const next = Math.max(0, (q[id] ?? 0) + d);
      return skin.list.multi ? { ...q, [id]: next } : { [id]: next > 0 ? 1 : 0 };
    });

  const back = () => setScreen((s) => (s === 'checkout' ? (skin.slots ? 'slots' : 'list') : s === 'slots' ? 'list' : s));
  const restart = () => {
    setScreen('list');
    setQty({});
    setSlot(null);
    setStep(0);
  };
  const advance = () => {
    setStep((s) => Math.min(steps.length - 1, s + 1));
    if (step + 1 >= steps.length - 1) window.setTimeout(() => setScreen('finish'), 900);
  };

  return (
    <div className="proto @container">
      <div className="flex flex-col items-center gap-6 @2xl:flex-row @2xl:items-start @2xl:justify-center @2xl:gap-10">
        {/* Customer app */}
        <PhoneShell className="@2xl:mx-0">
          <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2.5">
            {screen === 'slots' || screen === 'checkout' ? (
              <button type="button" className="ui-icon-btn !size-7" aria-label="Back" onClick={back}>
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
            ) : (
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--brand-ink)] text-[0.7rem] font-[850] text-white">
                {app.slice(0, 1).toUpperCase()}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.82rem] font-[800]">{app}</span>
              <span className="block truncate text-[0.62rem] text-fg-3">
                {screen === 'list' ? skin.list.hint : screen === 'slots' ? skin.slots?.title : screen === 'checkout' ? skin.checkout.title : screen === 'track' ? skin.track.title : skin.finish.title}
              </span>
            </span>
          </div>

          <div key={screen} data-lenis-prevent className="ui-pop ui-scroll min-h-0 flex-1 px-3 py-3 text-[0.74rem]">
            {screen === 'list' && (
              <>
                {/* Decorative search, as the real app's home screen has one */}
                <div aria-hidden="true" className="mb-3 flex items-center gap-2 rounded-full bg-surface-2 px-3 py-2 text-[0.68rem] text-fg-3">
                  <Search size={13} /> Search {app}
                </div>
                {skin.promo && (
                  <div className="app-promo mb-3 rounded-2xl px-3.5 py-3 text-white">
                    <p className="text-[0.8rem] font-[800] leading-tight">{skin.promo.title}</p>
                    <p className="mt-0.5 text-[0.66rem] text-white/85">{skin.promo.text}</p>
                  </div>
                )}
                <p className="text-[0.92rem] font-[800]">{skin.list.title}</p>
                <ul className="mt-2 space-y-2">
                  {skin.list.items.map((i) => {
                    const Icon = itemIcon(i.name, i.sub);
                    const chosen = (qty[i.id] ?? 0) > 0;
                    return (
                    <li key={i.id} className={cx('flex items-center gap-2.5 rounded-xl border p-2 transition-colors', chosen ? 'border-[var(--brand-ink)] bg-[color-mix(in_oklab,var(--brand)_7%,#fff)]' : 'border-line')}>
                      <span
                        aria-hidden="true"
                        className="grid size-12 shrink-0 place-items-center rounded-xl"
                        style={{ background: `linear-gradient(140deg, color-mix(in oklab, ${palette[i.tone][0]} 30%, #fff), color-mix(in oklab, ${palette[i.tone][0]} 10%, #fff))`, color: palette[i.tone][1] }}
                      >
                        <Icon size={22} strokeWidth={1.6} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold">{i.name}</span>
                        <span className="block truncate text-[0.64rem] text-fg-3">{i.sub}</span>
                        <span className="mt-0.5 flex items-center gap-1.5">
                          <span className="font-[750] tabular-nums">{inr(i.price)}</span>
                          {i.tag && <span className="ui-chip ui-brand">{i.tag}</span>}
                        </span>
                      </span>
                      {(qty[i.id] ?? 0) > 0 && skin.list.multi ? (
                        <span className="flex items-center gap-0.5">
                          <button type="button" className="ui-icon-btn !size-6" aria-label={`One less ${i.name}`} onClick={() => set(i.id, -1)}>
                            <Minus size={12} aria-hidden="true" />
                          </button>
                          <span className="w-4 text-center font-semibold tabular-nums">{qty[i.id]}</span>
                          <button type="button" className="ui-icon-btn !size-6" aria-label={`One more ${i.name}`} onClick={() => set(i.id, 1)}>
                            <Plus size={12} aria-hidden="true" />
                          </button>
                        </span>
                      ) : (
                        <button type="button" className={cx('ui-btn !min-h-0 !px-2.5 !py-1', (qty[i.id] ?? 0) > 0 && 'ui-btn-ghost')} onClick={() => set(i.id, (qty[i.id] ?? 0) > 0 ? -1 : 1)}>
                          {(qty[i.id] ?? 0) > 0 ? 'Chosen' : skin.list.multi ? 'Add' : 'Choose'}
                        </button>
                      )}
                    </li>
                    );
                  })}
                </ul>
              </>
            )}
            {screen === 'slots' && skin.slots && (
              <>
                <p className="text-[0.92rem] font-[800]">{skin.slots.title}</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {skin.slots.options.map((o) => (
                    <button key={o} type="button" aria-pressed={slot === o} onClick={() => setSlot(o)} className={cx('rounded-xl border px-2 py-2 text-[0.72rem] font-semibold', slot === o ? 'border-[var(--brand-ink)] bg-[color-mix(in_oklab,var(--brand)_12%,#fff)]' : 'border-line')}>
                      {o}
                    </button>
                  ))}
                </div>
              </>
            )}
            {screen === 'checkout' && (
              <>
                <ul className="space-y-1">
                  {picked.map((i) => (
                    <li key={i.id} className="flex justify-between gap-2">
                      <span className="truncate">
                        {skin.list.multi && `${qty[i.id]} × `}
                        {i.name}
                      </span>
                      <span className="tabular-nums">{inr(i.price * (qty[i.id] ?? 0))}</span>
                    </li>
                  ))}
                  {skin.checkout.fees.map((f) => (
                    <li key={f.label} className="flex justify-between gap-2 text-fg-3">
                      <span>{f.label}</span>
                      <span className="tabular-nums">{f.amount ? inr(f.amount) : 'Free'}</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-2 border-t border-line pt-1.5 text-[0.86rem] font-[800]">
                    <span>Total</span>
                    <span className="tabular-nums">{inr(total)}</span>
                  </li>
                </ul>
                {slot && <p className="mt-2 rounded-lg bg-surface-2 px-2.5 py-1.5 text-[0.7rem]">Slot: {slot}</p>}
                <p className="mt-3 text-[0.7rem] font-semibold">Pay with</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {skin.checkout.pay.map((p) => (
                    <button key={p} type="button" aria-pressed={payWith === p} onClick={() => setPayWith(p)} className={cx('ui-chip !px-2.5 !py-1', payWith === p ? 'ui-brand' : 'ui-grey')}>
                      {p}
                    </button>
                  ))}
                </div>
              </>
            )}
            {screen === 'track' && (
              <>
                <div aria-hidden="true" className="app-map relative h-28 overflow-hidden rounded-xl">
                  <span className="app-route" />
                  <span className="app-dot" style={{ left: `${10 + (step / Math.max(1, steps.length - 1)) * 75}%` }} />
                </div>
                <ol className="mt-3 space-y-2" aria-live="polite">
                  {steps.map((s, i) => (
                    <li key={s.label} className={cx('flex items-start gap-2', i > step && 'text-fg-3')}>
                      {i < step ? (
                        <Check size={14} className="mt-0.5 shrink-0 ui-text-green" aria-hidden="true" />
                      ) : i === step ? (
                        <span className="ui-live mt-1 shrink-0" aria-hidden="true" />
                      ) : (
                        <CircleDot size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      )}
                      <span className={i === step ? 'font-semibold' : undefined}>{s.label}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 rounded-lg bg-surface-2 px-2.5 py-1.5 text-[0.7rem]">
                  {skin.partner.name} · {skin.partner.detail}
                </p>
              </>
            )}
            {screen === 'finish' && (
              <>
                <p className="flex items-center gap-1.5 text-[0.92rem] font-[800]">
                  <Check size={16} className="ui-text-green" aria-hidden="true" /> {skin.finish.title}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {skin.finish.lines.map((l) => (
                    <li key={l} className="rounded-lg bg-surface-2 px-2.5 py-1.5">
                      {l}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="shrink-0 border-t border-line px-3 py-2.5">
            {screen === 'list' && (
              <button type="button" className="ui-btn w-full" disabled={!picked.length} onClick={() => setScreen(skin.slots ? 'slots' : 'checkout')}>
                {picked.length ? `Continue · ${inr(itemsTotal)}` : skin.list.multi ? 'Add something to continue' : 'Choose one to continue'}
              </button>
            )}
            {screen === 'slots' && (
              <button type="button" className="ui-btn w-full" disabled={!slot} onClick={() => setScreen('checkout')}>
                {slot ? `Continue · ${slot}` : 'Pick a slot'}
              </button>
            )}
            {screen === 'checkout' && (
              <button
                type="button"
                className="ui-btn w-full"
                onClick={() => {
                  setStep(0);
                  setScreen('track');
                }}
              >
                {skin.checkout.confirm ?? 'Pay'} {inr(total)} · {payWith}
              </button>
            )}
            {screen === 'track' && <p className="text-center text-[0.68rem] text-fg-3">Updates live from the {skin.partner.title.toLowerCase()} →</p>}
            {screen === 'finish' && (
              <button type="button" className="ui-btn ui-btn-ghost w-full" onClick={restart}>
                {skin.finish.button}
              </button>
            )}
          </div>
        </PhoneShell>

        {/* Partner app */}
        <div className="flex w-full max-w-[20rem] flex-col items-center gap-3">
          <PhoneShell dark className="max-w-[17rem]">
            <div className="flex shrink-0 items-center gap-2 border-b border-white/10 px-3 py-2.5">
              <Package size={15} aria-hidden="true" />
              <span className="text-[0.78rem] font-semibold">{skin.partner.title}</span>
            </div>
            <div className="min-h-0 flex-1 px-3 py-3 text-[0.72rem]">
              {screen === 'track' || screen === 'finish' ? (
                <div className="ui-pop rounded-xl bg-white/10 p-3">
                  <p className="text-[0.62rem] uppercase tracking-[0.1em] text-white/60">Current job</p>
                  <p className="mt-1 font-semibold">
                    {picked.map((i) => i.name).join(', ') || '—'}
                  </p>
                  {slot && <p className="text-white/70">{slot}</p>}
                  <p className="mt-2 text-white/70">{inr(total)} · {payWith}</p>
                  {!finished && screen === 'track' ? (
                    <button type="button" onClick={advance} className="mt-3 w-full rounded-full bg-[#16a34a] px-3 py-2 text-[0.74rem] font-semibold text-white">
                      {steps[step + 1]?.partner}
                    </button>
                  ) : (
                    <p className="mt-3 flex items-center gap-1.5 font-semibold text-[#86efac]">
                      <Check size={14} aria-hidden="true" /> Job complete
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex h-full flex-col gap-3">
                  <div aria-hidden="true" className="app-map app-map-dark relative h-36 overflow-hidden rounded-xl">
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <span className="ui-live !size-3" />
                    </span>
                  </div>
                  <p className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                    <span className="flex items-center gap-2 font-semibold">
                      <span className="ui-live" aria-hidden="true" /> Online
                    </span>
                    <span className="text-white/60">{skin.partner.name}</span>
                  </p>
                  {skin.partner.stats && (
                    <dl className="grid grid-cols-2 gap-2">
                      {skin.partner.stats.map((st) => (
                        <div key={st.label} className="flex flex-col-reverse rounded-xl bg-white/5 px-3 py-2">
                          <dt className="text-[0.6rem] text-white/60">{st.label}</dt>
                          <dd className="text-[0.86rem] font-[800] tabular-nums">{st.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="mt-auto flex items-center gap-1.5 text-white/60">
                    <Navigation size={12} aria-hidden="true" /> Waiting for the next job — place one on the customer app.
                  </p>
                </div>
              )}
            </div>
          </PhoneShell>
          <AddOnStrip slug={slug} className="justify-center" />
          <p className="max-w-[18rem] text-center text-[0.7rem] text-fg-3">Tap the button on the {skin.partner.title.toLowerCase()} to move the customer’s live tracking along.</p>
        </div>
      </div>
    </div>
  );
}
