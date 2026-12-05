'use client';

/**
 * Shared pieces for the free tools (D-081): fields, results, copy and download helpers, print-to-PDF and
 * on-device storage. Tools render inside `.proto` (fixed light tokens, see globals.css) like the live demos.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { cx } from '@/lib/utils';

export const BRAND_VARS = { '--brand': '#00AEEF', '--brand-ink': '#006A94' } as CSSProperties;

/** The light working surface every tool sits on. */
export function ToolFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('proto @container rounded-[var(--radius-lg)] border border-line bg-bg p-3 shadow-[var(--shadow-md)] sm:p-5', className)} style={BRAND_VARS}>
      {children}
    </div>
  );
}

export function Panel({
  title,
  actions,
  children,
  className,
}: {
  title?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cx('ui-panel min-w-0 p-4', className)}>
      {(title || actions) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {title && <h3 className="text-sm font-[750]">{title}</h3>}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({ label, hint, children, className }: { label: ReactNode; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cx('flex min-w-0 flex-col gap-1', className)}>
      <span className="text-[0.7rem] font-semibold text-fg-3">{label}</span>
      {children}
      {hint && <span className="text-[0.68rem] leading-snug text-fg-3">{hint}</span>}
    </label>
  );
}

/** A number typed as text (so "1,0" mid-typing and empty both work); parse with `num()`. */
export function NumberInput({
  value,
  onChange,
  prefix,
  suffix,
  placeholder = '0',
  className,
  ...rest
}: {
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  className?: string;
  id?: string;
  'aria-label'?: string;
  min?: number;
  max?: number;
}) {
  return (
    <span className={cx('relative flex items-center', className)}>
      {prefix && <span className="pointer-events-none absolute left-2.5 text-[0.8rem] text-fg-3">{prefix}</span>}
      <input
        className={cx('ui-input tabular-nums', prefix && '!pl-6', suffix && '!pr-10')}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9.,-]/g, ''))}
        {...rest}
      />
      {suffix && <span className="pointer-events-none absolute right-2.5 text-[0.75rem] text-fg-3">{suffix}</span>}
    </span>
  );
}

/** "1,25,000.50" → 125000.5; anything unusable → 0 */
export function num(value: string | number): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  const n = Number.parseFloat(value.replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

const inrFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inrFmt0 = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
/** 125000.5 → "₹1,25,000.50" */
export const inr = (n: number) => inrFmt.format(n);
/** 125000.5 → "₹1,25,001" */
export const inr0 = (n: number) => inrFmt0.format(n);

const moneyCache = new Map<string, Intl.NumberFormat>();
/** Money in any currency with the locale that suits it (USD → en-US, GBP → en-GB …). */
export function money(n: number, currency: string, digits = 2): string {
  const key = `${currency}-${digits}`;
  let f = moneyCache.get(key);
  if (!f) {
    const locale = currency === 'INR' ? 'en-IN' : currency === 'GBP' ? 'en-GB' : currency === 'EUR' ? 'en-IE' : currency === 'AED' ? 'en-AE' : currency === 'AUD' ? 'en-AU' : currency === 'CAD' ? 'en-CA' : currency === 'SGD' ? 'en-SG' : 'en-US';
    f = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: digits });
    moneyCache.set(key, f);
  }
  return f.format(n);
}

/** Plain number with grouping: 1234567.8 → "1,234,567.8" */
export const plain = (n: number, digits = 2, locale = 'en-US') =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(n);

/** Percent with up to 2 decimals: 12.3456 → "12.35%" */
export const pct = (n: number) => `${plain(n, 2)}%`;

export function ResultRow({ label, value, strong, hint }: { label: ReactNode; value: ReactNode; strong?: boolean; hint?: ReactNode }) {
  return (
    <div className={cx('flex items-baseline justify-between gap-4 py-1.5', strong && 'border-t border-line pt-2.5 text-[0.95rem] font-[800]')}>
      <dt className={cx(!strong && 'text-fg-2')}>
        {label}
        {hint && <span className="block text-[0.68rem] font-normal text-fg-3">{hint}</span>}
      </dt>
      <dd className="text-right tabular-nums">{value}</dd>
    </div>
  );
}

/** The headline number of a result. */
export function BigResult({ label, value, sub, tone }: { label: ReactNode; value: ReactNode; sub?: ReactNode; tone?: 'ok' | 'bad' }) {
  return (
    <div className="rounded-[0.85rem] bg-[color-mix(in_oklab,var(--brand)_10%,#fff)] px-4 py-3.5">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-fg-3">{label}</p>
      <p className={cx('mt-1 text-[clamp(1.6rem,4cqi,2.2rem)] font-[800] leading-tight tracking-[-0.03em] tabular-nums', tone === 'ok' && 'ui-ok', tone === 'bad' && 'ui-bad')}>{value}</p>
      {sub && <p className="mt-1 text-[0.75rem] text-fg-2">{sub}</p>}
    </div>
  );
}

/** Copies text; falls back to selecting a hidden textarea where the Clipboard API is blocked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

export function CopyButton({ text, label = 'Copy', className, ghost }: { text: string; label?: string; className?: string; ghost?: boolean }) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      className={cx('ui-btn', ghost && 'ui-btn-ghost', className)}
      disabled={!text}
      onClick={async () => {
        if (await copyText(text)) {
          setDone(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setDone(false), 1800);
        }
      }}
    >
      {done ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">{done ? 'Copied' : label}</span>
    </button>
  );
}

export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function downloadText(filename: string, text: string, type = 'text/plain') {
  downloadBlob(filename, new Blob([text], { type: `${type};charset=utf-8` }));
}

export function downloadDataUrl(filename: string, dataUrl: string) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** Renders an <svg> element to a PNG data URL at `scale`× its size, on white (or transparent with `background: null`). */
export function svgToPng(svg: SVGSVGElement, scale = 3, background: string | null = '#ffffff'): Promise<string> {
  const xml = new XMLSerializer().serializeToString(svg);
  const { width, height } = svg.viewBox.baseVal.width ? svg.viewBox.baseVal : svg.getBoundingClientRect();
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas unavailable'));
      if (background) {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Could not draw the image'));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
  });
}

/**
 * Prints one element on its own (the page's print CSS hides everything else, see #print-root in globals.css).
 * "Save as PDF" in the print dialog gives the PDF. `page` adds an @page rule for this print only.
 */
export function printNode(node: HTMLElement | null, mode: 'paper' | 'sheet' = 'paper', page?: string) {
  if (!node) return;
  const root = document.createElement('div');
  root.id = 'print-root';
  root.className = 'proto';
  root.dataset.mode = mode;
  root.appendChild(node.cloneNode(true));
  if (page) {
    // A page rule for this print only, e.g. "size: A4 landscape; margin: 0" for certificates (later rule wins).
    const style = document.createElement('style');
    style.textContent = `@media print { @page { ${page} } }`;
    root.appendChild(style);
  }
  document.body.appendChild(root);
  document.documentElement.setAttribute('data-print', '');
  const done = () => {
    root.remove();
    document.documentElement.removeAttribute('data-print');
  };
  window.addEventListener('afterprint', done, { once: true });
  window.print();
}

/**
 * State saved on this device (localStorage). Only for client-only tools: the first render already reads
 * storage, so the server never renders a version that would differ.
 */
export function useStoredState<T>(key: string, initial: () => T, isValid: (v: unknown) => boolean = () => true): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isValid(parsed)) return parsed as T;
      }
    } catch {
      /* blocked or corrupt storage: start fresh */
    }
    return initial();
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode or full storage: the tool still works, it just isn't remembered */
    }
  }, [key, value]);
  return [value, setValue];
}

/** Today as YYYY-MM-DD in the visitor's time zone. */
export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

/** "2026-11-17" → "17 Nov 2026" (India) or "Nov 17, 2026" (US) */
export function formatDocDate(iso: string, locale: 'en-IN' | 'en-US' = 'en-IN'): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** Reads an image the visitor picked as a data URL; null (with a message) when it is too big or unreadable. */
export function readImageFile(file: File | undefined, maxBytes = 400_000): Promise<string | null> {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    if (!file.type.startsWith('image/')) {
      window.alert?.('Please choose an image file (PNG, JPG, WebP or SVG).');
      return resolve(null);
    }
    if (file.size > maxBytes) {
      window.alert?.(`Please use an image under ${Math.round(maxBytes / 1000)} KB.`);
      return resolve(null);
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

/** Whole months between two YYYY-MM month keys, inclusive: ("2026-04", "2027-03") → 12 */
export function monthsBetween(from: string, to: string): string[] {
  const [fy, fm] = from.split('-').map(Number);
  const [ty, tm] = to.split('-').map(Number);
  if (!fy || !fm || !ty || !tm) return [];
  const out: string[] = [];
  let y = fy;
  let m = fm;
  while ((y < ty || (y === ty && m <= tm)) && out.length < 36) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out;
}

/** "2026-04" → "April 2026" */
export function monthLabel(key: string, short = false): string {
  const [y, m] = key.split('-').map(Number);
  if (!y || !m) return key;
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-IN', { month: short ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Days in a YYYY-MM month. */
export function daysInMonth(key: string): number {
  const [y, m] = key.split('-').map(Number);
  if (!y || !m) return 30;
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/**
 * Reads a photo of any size and returns a small JPEG data URL (fits maxW × maxH), so several photos fit in
 * browser storage. null (with a message) when the file is not an image.
 */
export function readPhoto(file: File | undefined, maxW = 360, maxH = 450, quality = 0.86): Promise<string | null> {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    if (!file.type.startsWith('image/')) {
      window.alert?.('Please choose a photo (JPG, PNG or WebP).');
      return resolve(null);
    }
    if (file.size > 15_000_000) {
      window.alert?.('Please use a photo under 15 MB.');
      return resolve(null);
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext('2d');
      URL.revokeObjectURL(url);
      if (!ctx) return resolve(null);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      window.alert?.('That image could not be read. Try a JPG or PNG.');
      resolve(null);
    };
    img.src = url;
  });
}

/** 1234567 → "1.2M", 85400 → "85.4K" */
export function compact(n: number): string {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}

export interface LocaleGuess {
  country: 'US' | 'GB' | 'CA' | 'AU' | 'AE' | 'IN' | 'SG' | 'EU' | 'OTHER';
  currency: string;
  /** Distances in miles (US, UK) */
  miles: boolean;
}

/**
 * The visitor's likely country, currency and units from the browser's time zone (no network, nothing stored).
 * Tools render in US dollars on the server — what search engines see — and switch to this after loading.
 */
export function guessLocale(): LocaleGuess {
  let tz = '';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    tz = '';
  }
  if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return { country: 'IN', currency: 'INR', miles: false };
  if (tz === 'Asia/Dubai' || tz === 'Asia/Muscat') return { country: 'AE', currency: 'AED', miles: false };
  if (tz === 'Europe/London' || tz === 'Europe/Belfast') return { country: 'GB', currency: 'GBP', miles: true };
  if (tz.startsWith('Australia/')) return { country: 'AU', currency: 'AUD', miles: false };
  if (['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/St_Johns', 'America/Regina', 'America/Montreal', 'America/Moncton'].includes(tz))
    return { country: 'CA', currency: 'CAD', miles: false };
  if (tz === 'Asia/Singapore') return { country: 'SG', currency: 'SGD', miles: false };
  if (tz.startsWith('Europe/')) return { country: 'EU', currency: 'EUR', miles: false };
  if (tz.startsWith('America/') || tz.startsWith('US/') || tz.startsWith('Pacific/Honolulu')) return { country: 'US', currency: 'USD', miles: true };
  return { country: 'OTHER', currency: 'USD', miles: false };
}

/**
 * A currency choice that starts as `initial` (server render) and moves to the visitor's local currency after
 * loading — if it is one the tool offers and the visitor hasn't picked one yet.
 */
export function useLocalCurrency(initial: string, offered: readonly string[]): [string, (c: string) => void] {
  const [currency, setCurrency] = useState(initial);
  const touched = useRef(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const local = guessLocale().currency;
      if (!touched.current && offered.includes(local)) setCurrency(local);
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once after the first paint
  }, []);
  return [
    currency,
    (c: string) => {
      touched.current = true;
      setCurrency(c);
    },
  ];
}
