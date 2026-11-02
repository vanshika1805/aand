'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, MapPin, Minus, Plus, ShoppingBag, Truck } from 'lucide-react';
import { PhoneShell } from '../Frames';
import { inr } from '../hooks';
import { Notes } from './Notes';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/** D2C Shopping App (D-050). Sample snack brand; "yourbrand." stands in for the client's brand. */

interface Product {
  id: string;
  name: string;
  size: string;
  price: number;
  cat: 'Chips' | 'Sweets' | 'Nuts';
  color: string;
}

const PRODUCTS: Product[] = [
  { id: 'mk', name: 'Roasted makhana · Peri peri', size: '80 g', price: 149, cat: 'Chips', color: '#E11D48' },
  { id: 'rg', name: 'Ragi chips · Masala', size: '100 g', price: 99, cat: 'Chips', color: '#D97706' },
  { id: 'ck', name: 'Jaggery peanut chikki', size: '200 g', price: 129, cat: 'Sweets', color: '#92400E' },
  { id: 'tm', name: 'Trail mix · Classic', size: '200 g', price: 249, cat: 'Nuts', color: '#15803D' },
  { id: 'da', name: 'Dark chocolate almonds', size: '150 g', price: 299, cat: 'Nuts', color: '#4A2511' },
  { id: 'mc', name: 'Millet cookies', size: '150 g', price: 119, cat: 'Sweets', color: '#7E22CE' },
];
const FREE_DELIVERY = 499;
const DELIVERY_FEE = 49;

type Screen = 'home' | 'cart' | 'checkout' | 'otp' | 'paying' | 'done';

const NOTES: { screen: Screen[]; title: string; text: string }[] = [
  { screen: ['home'], title: 'Free-delivery nudge', text: 'The bar shows how close the cart is to free delivery — the simplest lever on basket size.' },
  { screen: ['cart'], title: 'Goes well with', text: 'One relevant add-on, one tap — not a carousel of everything.' },
  { screen: ['checkout'], title: 'One-screen checkout', text: 'Address, delivery and payment together. Guest checkout, pincode checked as you type.' },
  { screen: ['otp', 'paying'], title: 'UPI first, COD confirmed', text: 'UPI opens the payment app in a tap. Cash orders are confirmed by a WhatsApp OTP, so fewer are refused at the door.' },
  { screen: ['done'], title: 'Updates on WhatsApp', text: 'Order, dispatch and delivery messages replace “where is my order?” calls.' },
];

function Pack({ product, small = false }: { product: Product; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx('relative grid place-items-center overflow-hidden rounded-xl text-white', small ? 'size-11' : 'aspect-square w-full')}
      style={{ background: `radial-gradient(120% 90% at 30% 15%, color-mix(in oklab, ${product.color} 55%, #fff), ${product.color})` }}
    >
      <span className={cx('rounded-md bg-white/90 px-1.5 py-0.5 font-[800] tracking-[-0.02em] text-[#0e0e12]', small ? 'text-[0.45rem]' : 'text-[0.6rem]')}>yourbrand.</span>
      {!small && <span className="absolute bottom-1.5 text-[0.55rem] font-semibold opacity-90">{product.size}</span>}
    </span>
  );
}

export default function ShopDemo({ compact = false }: DemoProps) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [screen, setScreen] = useState<Screen>('home');
  const [cat, setCat] = useState<'All' | Product['cat']>('All');
  const [pay, setPay] = useState<'upi' | 'card' | 'cod'>('upi');
  const [pincode, setPincode] = useState('226010');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const items = PRODUCTS.filter((p) => cart[p.id]);
  const count = items.reduce((n, p) => n + cart[p.id]!, 0);
  const subtotal = items.reduce((s, p) => s + p.price * cart[p.id]!, 0);
  const delivery = subtotal >= FREE_DELIVERY || subtotal === 0 ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const toFree = Math.max(0, FREE_DELIVERY - subtotal);
  const suggestion = PRODUCTS.find((p) => !cart[p.id] && p.price <= Math.max(toFree, 150)) ?? PRODUCTS.find((p) => !cart[p.id]);
  const pinOk = /^[1-9][0-9]{5}$/.test(pincode);

  const add = (id: string, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  const place = () => {
    if (pay === 'cod') {
      setScreen('otp');
      return;
    }
    setScreen('paying');
    timer.current = window.setTimeout(() => setScreen('done'), 1400);
  };

  const reset = () => {
    setCart({});
    setScreen('home');
  };

  const freeBar = (
    <div className="rounded-xl bg-[#fff1f3] px-3 py-2">
      <p className="flex items-center gap-1.5 text-[0.68rem] font-semibold text-[#9f1239]">
        <Truck size={12} aria-hidden="true" />
        {toFree > 0 ? `Add ${inr(toFree)} more for free delivery` : 'You’ve unlocked free delivery'}
      </p>
      <span className="ui-bar mt-1.5 block bg-white" aria-hidden="true">
        <span style={{ width: `${Math.min(subtotal / FREE_DELIVERY, 1) * 100}%` }} />
      </span>
    </div>
  );

  const stepper = (p: Product) => (
    <span className="inline-flex items-center rounded-lg bg-[var(--brand-ink)] text-white">
      <button type="button" className="grid size-7 place-items-center" aria-label={`Remove one ${p.name}`} onClick={() => add(p.id, -1)}>
        <Minus size={12} aria-hidden="true" />
      </button>
      <span className="w-4 text-center text-[0.72rem] font-bold tabular-nums">{cart[p.id]}</span>
      <button type="button" className="grid size-7 place-items-center" aria-label={`Add one more ${p.name}`} onClick={() => add(p.id, 1)}>
        <Plus size={12} aria-hidden="true" />
      </button>
    </span>
  );

  const header = (title: string, back?: Screen) => (
    <div className="flex h-11 shrink-0 items-center gap-2 px-4">
      {back && (
        <button type="button" className="ui-icon-btn -ml-2" aria-label="Back" onClick={() => setScreen(back)}>
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
      )}
      <p className="flex-1 text-[0.85rem] font-[800]">{title}</p>
    </div>
  );

  let body;
  if (screen === 'home') {
    body = (
      <>
        <div className="flex h-11 shrink-0 items-center justify-between px-4">
          <p className="text-[1.05rem] font-[850] tracking-[-0.04em]">yourbrand.</p>
          <button type="button" className="relative grid size-9 place-items-center rounded-full bg-[#f4f3ef]" aria-label={`Cart, ${count} items`} onClick={() => count && setScreen('cart')}>
            <ShoppingBag size={16} aria-hidden="true" />
            {count > 0 && (
              <span key={count} className="ui-pop absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-[var(--brand-ink)] text-[0.55rem] font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
        <div data-lenis-prevent className="ui-scroll flex-1 px-4 pb-20">
          <div className="rounded-2xl p-3 text-white" style={{ background: 'linear-gradient(135deg, var(--brand-ink), #881337)' }}>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] opacity-80">Healthy snacking</p>
            <p className="mt-0.5 text-[0.95rem] font-[800] leading-tight">Free delivery over {inr(FREE_DELIVERY)}</p>
          </div>
          <div className="mt-3 flex gap-1.5" role="group" aria-label="Category">
            {(['All', 'Chips', 'Sweets', 'Nuts'] as const).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cx('rounded-full px-3 py-1 text-[0.7rem] font-semibold', cat === c ? 'bg-[#0e0e12] text-white' : 'bg-[#f4f3ef] text-[#4a4a52]')}>
                {c}
              </button>
            ))}
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2.5">
            {PRODUCTS.filter((p) => cat === 'All' || p.cat === cat).map((p) => (
              <li key={p.id} className="rounded-2xl border border-[rgb(14_14_18/0.08)] p-2">
                <Pack product={p} />
                <p className="mt-1.5 line-clamp-2 min-h-[2.1em] text-[0.7rem] font-semibold leading-tight">{p.name}</p>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[0.78rem] font-[800]">{inr(p.price)}</span>
                  {cart[p.id] ? (
                    stepper(p)
                  ) : (
                    <button type="button" className="rounded-lg border border-[var(--brand-ink)] px-2.5 py-1 text-[0.68rem] font-bold text-[var(--brand-ink)]" onClick={() => add(p.id, 1)} aria-label={`Add ${p.name}`}>
                      ADD
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        {count > 0 && (
          <div className="ui-pop absolute inset-x-3 bottom-3 space-y-2">
            {freeBar}
            <button type="button" className="flex w-full items-center justify-between rounded-2xl bg-[var(--brand-ink)] px-4 py-3 text-white" onClick={() => setScreen('cart')}>
              <span className="text-[0.75rem] font-semibold">
                {count} {count === 1 ? 'item' : 'items'} · {inr(subtotal)}
              </span>
              <span className="text-[0.75rem] font-bold">View cart →</span>
            </button>
          </div>
        )}
      </>
    );
  } else if (screen === 'cart') {
    body = (
      <>
        {header('Your cart', 'home')}
        <div data-lenis-prevent className="ui-scroll flex-1 space-y-3 px-4 pb-24">
          {freeBar}
          <ul className="space-y-2">
            {items.map((p) => (
              <li key={p.id} className="flex items-center gap-2.5">
                <Pack product={p} small />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.72rem] font-semibold">{p.name}</p>
                  <p className="text-[0.68rem] text-[#5f5f67]">
                    {p.size} · {inr(p.price)}
                  </p>
                </div>
                {stepper(p)}
              </li>
            ))}
          </ul>
          {items.length === 0 && <p className="py-6 text-center text-[0.75rem] text-[#5f5f67]">Your cart is empty.</p>}
          {suggestion && items.length > 0 && (
            <div className="rounded-xl border border-dashed border-[rgb(14_14_18/0.18)] p-2.5">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-[#5f5f67]">Goes well with</p>
              <div className="mt-1.5 flex items-center gap-2.5">
                <Pack product={suggestion} small />
                <p className="min-w-0 flex-1 truncate text-[0.72rem] font-semibold">{suggestion.name}</p>
                <button type="button" className="rounded-lg border border-[var(--brand-ink)] px-2 py-1 text-[0.65rem] font-bold text-[var(--brand-ink)]" onClick={() => add(suggestion.id, 1)} aria-label={`Add ${suggestion.name}`}>
                  + {inr(suggestion.price)}
                </button>
              </div>
            </div>
          )}
          <dl className="space-y-1 rounded-xl bg-[#f6f5f1] p-3 text-[0.72rem]">
            <div className="flex justify-between">
              <dt>Items</dt>
              <dd>{inr(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd className={delivery ? '' : 'font-semibold text-[#15803d]'}>{delivery ? inr(delivery) : 'FREE'}</dd>
            </div>
            <div className="flex justify-between border-t border-[rgb(14_14_18/0.1)] pt-1 text-[0.8rem] font-[800]">
              <dt>To pay</dt>
              <dd>{inr(total)}</dd>
            </div>
          </dl>
        </div>
        <div className="absolute inset-x-3 bottom-3">
          <button type="button" disabled={!items.length} className="w-full rounded-2xl bg-[var(--brand-ink)] py-3 text-[0.8rem] font-bold text-white disabled:opacity-40" onClick={() => setScreen('checkout')}>
            Checkout · {inr(total)}
          </button>
        </div>
      </>
    );
  } else if (screen === 'checkout') {
    body = (
      <>
        {header('Checkout', 'cart')}
        <div data-lenis-prevent className="ui-scroll flex-1 space-y-3 px-4 pb-24">
          <div className="rounded-xl border border-[rgb(14_14_18/0.1)] p-3">
            <p className="flex items-center gap-1.5 text-[0.72rem] font-[750]">
              <MapPin size={13} aria-hidden="true" /> Deliver to
            </p>
            <p className="mt-1 text-[0.72rem] text-[#4a4a52]">Flat 302, Sector 12, Gomti Nagar, Lucknow</p>
            <label className="mt-2 flex items-center gap-2 text-[0.68rem] text-[#5f5f67]">
              Pincode
              <input className="ui-input !min-h-0 w-24 py-1" inputMode="numeric" maxLength={6} value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))} />
              <span className={cx('font-semibold', pinOk ? 'text-[#15803d]' : 'text-[#b91c1c]')}>{pinOk ? '✓ Delivers in 2 days' : 'Enter 6 digits'}</span>
            </label>
          </div>
          <fieldset className="space-y-1.5">
            <legend className="mb-1.5 text-[0.72rem] font-[750]">Pay with</legend>
            {(
              [
                ['upi', 'UPI', 'GPay, PhonePe, Paytm — one tap'],
                ['card', 'Card', 'Debit or credit card'],
                ['cod', 'Cash on delivery', 'Confirmed by WhatsApp OTP'],
              ] as const
            ).map(([id, label, hint]) => (
              <label key={id} className={cx('flex cursor-pointer items-center gap-2.5 rounded-xl border p-2.5', pay === id ? 'border-[var(--brand-ink)] bg-[#fff1f3]' : 'border-[rgb(14_14_18/0.1)]')}>
                <input type="radio" name="pay" value={id} checked={pay === id} onChange={() => setPay(id)} className="accent-[var(--brand-ink)]" />
                <span>
                  <span className="block text-[0.74rem] font-semibold">{label}</span>
                  <span className="block text-[0.66rem] text-[#5f5f67]">{hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="flex justify-between rounded-xl bg-[#f6f5f1] p-3 text-[0.8rem] font-[800]">
            <span>Total</span> <span>{inr(total)}</span>
          </p>
        </div>
        <div className="absolute inset-x-3 bottom-3">
          <button type="button" disabled={!pinOk} className="w-full rounded-2xl bg-[var(--brand-ink)] py-3 text-[0.8rem] font-bold text-white disabled:opacity-40" onClick={place}>
            {pay === 'upi' ? `Pay ${inr(total)} with UPI` : pay === 'card' ? `Pay ${inr(total)}` : 'Place order (cash)'}
          </button>
        </div>
      </>
    );
  } else if (screen === 'otp') {
    body = (
      <>
        {header('Confirm your order', 'checkout')}
        <div className="flex flex-1 flex-col items-center px-6 pt-6 text-center">
          <p className="text-[0.8rem] font-[750]">Enter the OTP sent on WhatsApp</p>
          <p className="mt-1 text-[0.7rem] text-[#5f5f67]">to +91 ••••• •4821 — confirms this cash order</p>
          <p className="sr-only">OTP 4827, auto-filled from WhatsApp</p>
          <div className="mt-5 flex gap-2" aria-hidden="true">
            {['4', '8', '2', '7'].map((d, i) => (
              <span key={i} className="ui-pop grid size-11 place-items-center rounded-xl border-2 border-[var(--brand-ink)] text-[1rem] font-[800]" style={{ animationDelay: `${i * 120}ms` }}>
                {d}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[0.66rem] font-semibold text-[#15803d]">Auto-filled from WhatsApp</p>
          <button type="button" className="mt-6 w-full rounded-2xl bg-[var(--brand-ink)] py-3 text-[0.8rem] font-bold text-white" onClick={() => setScreen('done')}>
            Confirm order
          </button>
        </div>
      </>
    );
  } else if (screen === 'paying') {
    body = (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="ui-spin size-10 rounded-full border-4 border-[#f4f3ef] border-t-[var(--brand-ink)]" aria-hidden="true" />
        <p className="text-[0.8rem] font-[750]">Opening your UPI app…</p>
        <p className="text-[0.68rem] text-[#5f5f67]">Approve {inr(total)} to yourbrand.</p>
      </div>
    );
  } else {
    body = (
      <div className="flex flex-1 flex-col px-5 pt-4">
        <div className="text-center">
          <span className="ui-pop mx-auto grid size-14 place-items-center rounded-full bg-[#dcfce7] text-[#15803d]">
            <Check size={28} aria-hidden="true" />
          </span>
          <p className="mt-3 text-[0.95rem] font-[800]">Order placed</p>
          <p className="text-[0.7rem] text-[#5f5f67]">
            #YB10427 · {inr(total)} · {pay === 'cod' ? 'Cash on delivery' : 'Paid'}
          </p>
        </div>
        <ol className="mt-5 space-y-3 border-l-2 border-[#f4f3ef] pl-4 text-[0.72rem]">
          {['Order confirmed', 'Packed', 'Shipped', 'Out for delivery'].map((s, i) => (
            <li key={s} className="relative">
              <span aria-hidden="true" className={cx('absolute -left-[1.4rem] top-0.5 size-3 rounded-full border-2', i === 0 ? 'border-[#15803d] bg-[#15803d]' : 'border-[#d6d3cc] bg-white')} />
              <span className={i === 0 ? 'font-semibold' : 'text-[#5f5f67]'}>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded-xl bg-[#f0fdf4] p-3 text-[0.68rem] text-[#166534]">Updates will arrive on WhatsApp. No “where is my order?” calls needed.</p>
        <button type="button" className="mt-auto mb-4 w-full rounded-2xl border border-[rgb(14_14_18/0.2)] py-3 text-[0.78rem] font-bold" onClick={reset}>
          Shop again
        </button>
      </div>
    );
  }

  return (
    <div className="proto @container">
      <div className={cx('flex flex-col items-center gap-6 @2xl:flex-row @2xl:items-start @2xl:justify-center', compact ? '@2xl:gap-8' : '@2xl:gap-12')}>
        <PhoneShell className={cx('@2xl:mx-0', compact && 'max-w-[18.5rem]')}>
          <div className="relative flex min-h-0 flex-1 flex-col">
            {body}
          </div>
        </PhoneShell>
        <Notes notes={NOTES.map((n) => ({ ...n, active: n.screen.includes(screen) }))} />
      </div>
    </div>
  );
}
