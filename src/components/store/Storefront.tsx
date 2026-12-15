'use client';

/**
 * Video store UI (D-089). Server-rendered markup for SEO, interactive on the client: pick videos into a cart,
 * then pay ₹29 each through Razorpay Checkout. On success the confirm route records the order and the buyer
 * gets a confirmation email. When payments aren't configured yet, the checkout falls back to an email order.
 */
import { useCallback, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Clock, Loader2, Mail, Play, Plus, ShoppingBag, X } from 'lucide-react';
import { cx } from '@/lib/utils';
import { site } from '@/content/site';
import {
  DELIVERY_PROMISE,
  formatINR,
  MAX_CART,
  PRICE_INR,
  type StoreCategory,
  type VideoProduct,
} from '@/content/store';
import { storeIcon } from './icons';

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
interface RazorpayOptions {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: { email: string };
  theme: { color: string };
  handler: (res: RazorpayResponse) => void;
  modal?: { ondismiss: () => void };
}
declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

const RZP_SRC = 'https://checkout.razorpay.com/v1/checkout.js';
let rzpPromise: Promise<boolean> | null = null;
function loadRazorpay(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  rzpPromise ??= new Promise<boolean>((resolve) => {
    const s = document.createElement('script');
    s.src = RZP_SRC;
    s.onload = () => resolve(true);
    s.onerror = () => {
      rzpPromise = null;
      resolve(false);
    };
    document.body.appendChild(s);
  });
  return rzpPromise;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Thumb({ product, category }: { product: VideoProduct; category: StoreCategory }) {
  const Icon = storeIcon[category.icon];
  if (product.thumbnail) {
    return (
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={360}
        height={640}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      style={{ background: `linear-gradient(145deg, ${category.accent[0]}, ${category.accent[1]})` }}
    >
      <Icon size={48} strokeWidth={1.5} className="text-white/85" aria-hidden="true" />
      <span className="absolute left-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-white/90 backdrop-blur-sm">
        {category.name}
      </span>
    </div>
  );
}

function ProductCard({
  product,
  category,
  inCart,
  onToggle,
}: {
  product: VideoProduct;
  category: StoreCategory;
  inCart: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="card group flex flex-col overflow-hidden p-0">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-surface-2">
        <Thumb product={product} category={category} />
        {product.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-fg shadow-sm">
            Popular
          </span>
        )}
        {product.preview && (
          <a
            href={product.preview}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100"
            aria-label={`Preview ${product.title}`}
          >
            <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-fg shadow">
              <Play size={16} aria-hidden="true" /> Preview
            </span>
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-[750] leading-snug tracking-[-0.015em]">{product.title}</h3>
        <p className="mt-1.5 text-sm italic leading-relaxed text-fg-2">“{product.hook}”</p>
        <p className="mt-2 text-sm leading-relaxed text-fg-3">{product.description}</p>

        <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-fg-3">
          <li className="chip">
            <Clock size={13} aria-hidden="true" /> {product.duration}
          </li>
          {product.formats.map((f) => (
            <li key={f} className="chip capitalize">
              {f === 'reel' ? 'Reel 9:16' : 'Short'}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-fg-3">Best for: {product.bestFor}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-xl font-[800] tracking-tight">{formatINR(PRICE_INR)}</span>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={inCart}
            className={cx(
              'btn btn-sm',
              inCart ? 'btn-secondary' : 'btn-primary',
            )}
          >
            {inCart ? (
              <>
                <Check size={16} aria-hidden="true" /> <span>Added</span>
              </>
            ) : (
              <>
                <Plus size={16} aria-hidden="true" /> <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export function Storefront({
  products,
  categories,
  paymentsEnabled,
}: {
  products: VideoProduct[];
  categories: StoreCategory[];
  paymentsEnabled: boolean;
}) {
  const [cart, setCart] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const inCart = useCallback((slug: string) => cart.includes(slug), [cart]);
  const total = cart.length * PRICE_INR;

  const toggle = useCallback((slug: string) => {
    setCart((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= MAX_CART) return prev;
      return [...prev, slug];
    });
  }, []);

  const cartTitles = cart.map((s) => products.find((p) => p.slug === s)?.title ?? s);

  const emailOrderHref = useMemo(() => {
    const subject = encodeURIComponent(`Video order — ${cart.length} video${cart.length > 1 ? 's' : ''}`);
    const body = encodeURIComponent(
      `Hi, I'd like to order these videos (₹${PRICE_INR} each):\n\n${cartTitles.map((t) => `• ${t}`).join('\n')}\n\nMy email: `,
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }, [cart.length, cartTitles]);

  const pay = useCallback(async () => {
    setMessage('');
    if (!EMAIL_RE.test(email.trim())) {
      setStatus('error');
      setMessage('Please enter a valid email — your videos are sent there.');
      return;
    }
    if (!agreed) {
      setStatus('error');
      setMessage('Please confirm you are 18+ and agree to the privacy policy to continue.');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/store/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), slugs: cart, consent: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error ?? 'Could not start the payment. Please try again.');
        return;
      }
      const ok = await loadRazorpay();
      if (!ok || !window.Razorpay) {
        setStatus('error');
        setMessage('Could not load the payment window. Check your connection and try again.');
        return;
      }
      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.orderId,
        amount: data.amount,
        currency: data.currency,
        name: data.name,
        description: data.description,
        prefill: { email: email.trim() },
        theme: { color: '#17171f' },
        handler: async (response) => {
          setStatus('loading');
          try {
            const confirm = await fetch('/api/store/confirm', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            });
            if (confirm.ok) {
              setStatus('success');
              setCart([]);
            } else {
              const d = await confirm.json().catch(() => ({}));
              setStatus('error');
              setMessage(d.error ?? 'Payment went through — we’ll email you shortly to confirm.');
            }
          } catch {
            setStatus('error');
            setMessage('Payment went through — we’ll email you shortly to confirm.');
          }
        },
        modal: { ondismiss: () => setStatus('idle') },
      });
      rzp.open();
      setStatus('idle');
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  }, [cart, email, agreed]);

  const close = useCallback(() => {
    if (status === 'loading') return;
    setOpen(false);
    setStatus('idle');
    setMessage('');
    setAgreed(false);
  }, [status]);

  return (
    <>
      {categories.map((c, ci) => {
        const list = products.filter((p) => p.category === c.slug);
        if (list.length === 0) return null;
        const Icon = storeIcon[c.icon];
        return (
          <section
            key={c.slug}
            id={c.slug}
            className={cx(ci % 2 === 0 ? 'theme-white' : 'theme-sand', 'section-y scroll-mt-24')}
          >
            <div className="wrap">
              <div className="flex items-center gap-3">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-[0.7rem] text-white"
                  style={{ background: `linear-gradient(145deg, ${c.accent[0]}, ${c.accent[1]})` }}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-2xl font-[800] tracking-[-0.02em]">{c.name}</h2>
                  <p className="text-sm text-fg-2">{c.tagline}</p>
                </div>
              </div>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((p) => (
                  <li key={p.slug} id={p.slug} className="scroll-mt-28">
                    <ProductCard product={p} category={c} inCart={inCart(p.slug)} onToggle={() => toggle(p.slug)} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {/* Sticky cart bar */}
      {cart.length > 0 && !open && (
        <div className="sticky bottom-4 z-30 px-4">
          <div className="mx-auto flex max-w-md items-center justify-between gap-4 rounded-full border border-line bg-fg px-5 py-3 text-bg shadow-lg">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <ShoppingBag size={18} aria-hidden="true" />
              {cart.length} video{cart.length > 1 ? 's' : ''} · {formatINR(total)}
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full bg-bg px-4 py-1.5 text-sm font-bold text-fg transition hover:opacity-90"
            >
              Checkout
            </button>
          </div>
        </div>
      )}

      {/* Checkout dialog */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
          onClick={close}
        >
          <div
            className="w-full max-w-md rounded-t-2xl bg-bg p-6 shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h2 className="text-xl font-[800] tracking-[-0.02em]">
                {status === 'success' ? 'Order confirmed 🎬' : 'Checkout'}
              </h2>
              <button type="button" onClick={close} aria-label="Close" className="text-fg-3 hover:text-fg">
                <X size={22} />
              </button>
            </div>

            {status === 'success' ? (
              <div className="mt-4 space-y-3 text-fg-2">
                <p className="flex items-center gap-2 font-semibold text-fg">
                  <Check size={18} className="text-emerald-600" aria-hidden="true" /> Payment received — thank you!
                </p>
                <p>
                  Your ready-to-upload video{cartTitles.length !== 1 ? 's' : ''} will arrive at{' '}
                  <strong className="text-fg">{email.trim()}</strong> {DELIVERY_PROMISE}.
                </p>
                <p className="text-sm text-fg-3">A confirmation email is on its way. Check spam if you don’t see it.</p>
                <button type="button" onClick={close} className="btn btn-primary mt-2 w-full justify-center">
                  <span>Done</span>
                </button>
              </div>
            ) : (
              <>
                <ul className="mt-4 max-h-40 space-y-2 overflow-y-auto border-y border-line py-3 text-sm">
                  {cart.map((s) => {
                    const p = products.find((x) => x.slug === s);
                    return (
                      <li key={s} className="flex items-center justify-between gap-3">
                        <span className="truncate text-fg-2">{p?.title ?? s}</span>
                        <span className="flex items-center gap-2">
                          <span className="font-semibold">{formatINR(PRICE_INR)}</span>
                          <button
                            type="button"
                            onClick={() => toggle(s)}
                            aria-label={`Remove ${p?.title ?? s}`}
                            className="text-fg-3 hover:text-fg"
                          >
                            <X size={15} />
                          </button>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex items-center justify-between py-3 text-base font-[800]">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>

                <label htmlFor="store-email" className="block text-sm font-semibold">
                  Email for delivery
                </label>
                <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3">
                  <Mail size={18} className="text-fg-3" aria-hidden="true" />
                  <input
                    id="store-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent py-3 text-fg outline-none"
                  />
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-fg-3">
                  <Clock size={13} aria-hidden="true" /> Delivered {DELIVERY_PROMISE}.
                </p>

                <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-fg-2">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 size-4 shrink-0"
                  />
                  <span>
                    I am 18 or older and agree to {site.name} using my email to deliver and confirm this order, as
                    described in the{' '}
                    <Link prefetch={false} href="/privacy" className="font-medium text-fg underline underline-offset-2">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {message && (
                  <p className={cx('mt-3 text-sm', status === 'error' ? 'text-red-600' : 'text-fg-2')}>{message}</p>
                )}

                {paymentsEnabled ? (
                  <button
                    type="button"
                    onClick={pay}
                    disabled={status === 'loading' || !agreed}
                    className="btn btn-primary mt-4 w-full justify-center disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden="true" /> <span>Processing…</span>
                      </>
                    ) : (
                      <span>Pay {formatINR(total)}</span>
                    )}
                  </button>
                ) : agreed ? (
                  <a href={emailOrderHref} className="btn btn-primary mt-4 w-full justify-center">
                    <Mail size={18} aria-hidden="true" /> <span>Order by email</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="btn btn-primary mt-4 w-full justify-center disabled:opacity-60"
                  >
                    <Mail size={18} aria-hidden="true" /> <span>Order by email</span>
                  </button>
                )}
                <p className="mt-3 text-center text-xs text-fg-3">
                  Secure payment via Razorpay · UPI, cards &amp; wallets
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
