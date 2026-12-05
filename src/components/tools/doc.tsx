'use client';

/**
 * Shared pieces for the document tools (D-082): the organisation profile saved on this device, letterheads,
 * the editor + live preview shell with its sticky toolbar, and signature blocks. Letters, salary slips, fee
 * receipts, report cards, certificates and ID cards all use them, so a visitor types their details once.
 */
import { useRef, type ReactNode } from 'react';
import { FilePlus, ImagePlus, Printer, RotateCcw, X } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, ToolFrame, readImageFile, useStoredState } from './kit';

export type LetterheadStyle = 'band' | 'classic' | 'minimal';

export interface Org {
  v: 1;
  name: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  /** GSTIN, CIN, school affiliation number … (optional) */
  regNo: string;
  logo: string;
  color: string;
  style: LetterheadStyle;
  signName: string;
  signTitle: string;
}

export const ORG_COLORS = ['#006A94', '#0e0e12', '#1d4ed8', '#7c3aed', '#be123c', '#15803d', '#b45309', '#0f766e'];

export function sampleOrg(): Org {
  return {
    v: 1,
    name: 'Your Organisation Pvt. Ltd.',
    address: '2nd Floor, Example House, Hazratganj, Lucknow 226001',
    email: 'hr@yourcompany.in',
    phone: '+91 98765 43210',
    website: 'www.yourcompany.in',
    regNo: '',
    logo: '',
    color: ORG_COLORS[0]!,
    style: 'band',
    signName: 'Priya Sharma',
    signTitle: 'HR Manager',
  };
}

const isOrg = (v: unknown) => Boolean(v && (v as Org).v === 1 && typeof (v as Org).name === 'string' && typeof (v as Org).color === 'string');

/** The organisation profile, shared by every document tool on this device. */
export function useOrg() {
  return useStoredState<Org>('aan-tools-org', sampleOrg, isOrg);
}

/** A collapsible editor section (open by default). */
export function Section({ title, aside, children, open = true }: { title: string; aside?: ReactNode; children: ReactNode; open?: boolean }) {
  return (
    <details className="ui-panel group p-4" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-[750] [&::-webkit-details-marker]:hidden">
        {title}
        {aside && <span className="truncate text-[0.72rem] font-medium text-fg-3">{aside}</span>}
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

/** Logo upload button pair (add/change + remove). */
export function LogoPicker({ value, onChange, label = 'logo' }: { value: string; onChange: (dataUrl: string) => void; label?: string }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        className="sr-only"
        aria-label={`Upload ${label}`}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          const url = await readImageFile(file);
          if (url) onChange(url);
        }}
      />
      <button type="button" className="ui-btn ui-btn-ghost" onClick={() => input.current?.click()}>
        <ImagePlus size={14} aria-hidden="true" /> {value ? `Change ${label}` : `Add ${label}`}
      </button>
      {value && (
        <button type="button" className="ui-btn ui-btn-ghost" onClick={() => onChange('')}>
          <X size={14} aria-hidden="true" /> Remove
        </button>
      )}
    </div>
  );
}

export function ColorSwatches({ value, onChange, label = 'Accent colour' }: { value: string; onChange: (c: string) => void; label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      {ORG_COLORS.map((c) => (
        <button
          key={c}
          type="button"
          aria-label={c}
          aria-pressed={value.toLowerCase() === c.toLowerCase()}
          onClick={() => onChange(c)}
          className="size-7 rounded-full ring-offset-2 ring-offset-[var(--surface)] aria-pressed:ring-2 aria-pressed:ring-[var(--fg)]"
          style={{ background: c }}
        />
      ))}
      <label className="relative ml-1 flex size-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-line text-[0.6rem] font-bold text-fg-3" title="Any colour">
        +
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Pick any colour" />
      </label>
    </div>
  );
}

/** The organisation editor used by every document tool. */
export function OrgEditor({
  org,
  setOrg,
  title = 'Your organisation',
  regLabel = 'GSTIN / CIN / registration no. (optional)',
  showSign = true,
  showStyle = false,
  open,
}: {
  org: Org;
  setOrg: (fn: (o: Org) => Org) => void;
  title?: string;
  regLabel?: string;
  showSign?: boolean;
  showStyle?: boolean;
  open?: boolean;
}) {
  const set = (k: keyof Org, v: string) => setOrg((o) => ({ ...o, [k]: v }));
  return (
    <Section title={title} aside={org.name || 'Add your details'} open={open ?? (!org.name || org.name.startsWith('Your Organisation'))}>
      <div className="grid gap-3 @md:grid-cols-2">
        <Field label="Name" className="@md:col-span-2">
          <input className="ui-input" value={org.name} onChange={(e) => set('name', e.target.value)} />
        </Field>
        <Field label="Address" className="@md:col-span-2">
          <textarea className="ui-input !min-h-[3.2rem] resize-y" value={org.address} onChange={(e) => set('address', e.target.value)} />
        </Field>
        <Field label="Email">
          <input className="ui-input" type="email" value={org.email} onChange={(e) => set('email', e.target.value)} />
        </Field>
        <Field label="Phone">
          <input className="ui-input" value={org.phone} onChange={(e) => set('phone', e.target.value)} />
        </Field>
        <Field label="Website">
          <input className="ui-input" value={org.website} onChange={(e) => set('website', e.target.value)} />
        </Field>
        <Field label={regLabel}>
          <input className="ui-input" value={org.regNo} onChange={(e) => set('regNo', e.target.value)} />
        </Field>
        {showSign && (
          <>
            <Field label="Signed by (name)">
              <input className="ui-input" value={org.signName} onChange={(e) => set('signName', e.target.value)} />
            </Field>
            <Field label="Signatory title">
              <input className="ui-input" value={org.signTitle} onChange={(e) => set('signTitle', e.target.value)} />
            </Field>
          </>
        )}
        <div className="grid gap-1 @md:col-span-2">
          <span className="text-[0.7rem] font-semibold text-fg-3">Logo and colour</span>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <LogoPicker value={org.logo} onChange={(v) => set('logo', v)} />
            <ColorSwatches value={org.color} onChange={(v) => set('color', v)} />
          </div>
        </div>
        {showStyle && (
          <div className="grid gap-1 @md:col-span-2">
            <span className="text-[0.7rem] font-semibold text-fg-3">Letterhead design</span>
            <div role="group" aria-label="Letterhead design" className="ui-seg">
              {(
                [
                  ['band', 'Modern band'],
                  ['classic', 'Classic centred'],
                  ['minimal', 'Minimal'],
                ] as const
              ).map(([v, l]) => (
                <button key={v} type="button" aria-pressed={org.style === v} onClick={() => setOrg((o) => ({ ...o, style: v }))}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}
        <p className="text-[0.68rem] text-fg-3 @md:col-span-2">Saved on this device and reused by every document tool here.</p>
      </div>
    </Section>
  );
}

function Logo({ org, className }: { org: Org; className?: string }) {
  if (!org.logo) return null;
  // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
  return <img src={org.logo} alt="" className={cx('object-contain', className)} />;
}

function contactLine(org: Org): string[] {
  return [org.phone, org.email, org.website].filter(Boolean);
}

/** Letterhead header in one of three designs. Sizes are in em so the print CSS can scale the whole page. */
export function Letterhead({ org, style = org.style }: { org: Org; style?: LetterheadStyle }) {
  const name = org.name || 'Your organisation';
  if (style === 'classic')
    return (
      <header className="pb-[0.9em] text-center" style={{ borderBottom: `0.25em double ${org.color}` }}>
        <Logo org={org} className="mx-auto mb-[0.5em] max-h-[4.2em] max-w-[10em]" />
        <p className="text-[1.75em] font-[800] uppercase leading-tight tracking-[0.06em]" style={{ color: org.color }}>
          {name}
        </p>
        {org.address && <p className="mt-[0.3em] whitespace-pre-line text-[0.92em] text-[#4a4a52]">{org.address}</p>}
        <p className="mt-[0.15em] text-[0.88em] text-[#4a4a52]">{contactLine(org).join('  ·  ')}</p>
        {org.regNo && <p className="text-[0.82em] text-[#63636b]">{org.regNo}</p>}
      </header>
    );
  if (style === 'minimal')
    return (
      <header className="flex flex-wrap items-end justify-between gap-[1em] border-b border-[rgb(14_14_18/0.15)] pb-[0.8em]">
        <div className="flex items-center gap-[0.7em]">
          <Logo org={org} className="max-h-[2.8em] max-w-[6em]" />
          <p className="text-[1.3em] font-[800] leading-tight tracking-[-0.01em]">{name}</p>
        </div>
        <div className="text-right text-[0.85em] leading-snug text-[#4a4a52]">
          {contactLine(org).map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
      </header>
    );
  return (
    <header className="relative">
      <div aria-hidden="true" className="lh-band absolute inset-x-[-2.4em] top-[-2.4em] h-[0.55em]" style={{ background: org.color }} />
      <div className="flex flex-wrap items-start justify-between gap-[1em] pb-[0.9em]" style={{ borderBottom: `0.14em solid ${org.color}` }}>
        <div className="flex max-w-[64%] items-start gap-[0.8em]">
          <Logo org={org} className="max-h-[3.6em] max-w-[7em]" />
          <div>
            <p className="text-[1.45em] font-[800] leading-tight tracking-[-0.02em]" style={{ color: org.color }}>
              {name}
            </p>
            {org.address && <p className="mt-[0.25em] whitespace-pre-line text-[0.88em] text-[#4a4a52]">{org.address}</p>}
          </div>
        </div>
        <div className="text-right text-[0.86em] leading-snug text-[#4a4a52]">
          {contactLine(org).map((c) => (
            <p key={c}>{c}</p>
          ))}
          {org.regNo && <p className="text-[#63636b]">{org.regNo}</p>}
        </div>
      </div>
    </header>
  );
}

/** Footer line for letterheads (only the band design carries one). */
export function LetterFooter({ org }: { org: Org }) {
  if (org.style !== 'band') return null;
  return (
    <footer className="mt-[2em] border-t pt-[0.5em] text-center text-[0.78em] text-[#63636b]" style={{ borderColor: `${org.color}55` }}>
      {[org.name, org.website || org.email].filter(Boolean).join('  ·  ')}
    </footer>
  );
}

/** A signature line with name and title. */
export function SignBlock({ name, title, label, align = 'left', className }: { name?: string; title?: string; label?: string; align?: 'left' | 'right' | 'center'; className?: string }) {
  return (
    <div className={cx(align === 'right' && 'text-right', align === 'center' && 'text-center', className)}>
      {label && <p className="font-[650]">{label}</p>}
      <div className="mt-[2.6em] inline-block min-w-[11em] border-t border-[rgb(14_14_18/0.35)] pt-[0.3em]">
        {name && <p className="font-[700]">{name}</p>}
        {title && <p className="text-[#63636b]">{title}</p>}
        {!name && !title && <p className="text-[#63636b]">Signature</p>}
      </div>
    </div>
  );
}

/**
 * The white page every document tool previews and prints. `a4` keeps it at least one A4 page tall (on screen by
 * aspect ratio, in print by height) so footers sit at the bottom like real stationery.
 */
export function Paper({ children, paperRef, a4, className }: { children: ReactNode; paperRef?: React.Ref<HTMLDivElement>; a4?: boolean; className?: string }) {
  return (
    <div
      ref={paperRef}
      className={cx(
        'inv-paper doc-scale relative flex flex-col rounded-[0.5rem] border border-line bg-white p-[2.4em] text-[0.74rem] leading-relaxed text-[#0e0e12] shadow-[var(--shadow-md)] @md:text-[0.8rem]',
        a4 && 'doc-a4',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Editor on the left, live preview on the right, a sticky toolbar on top. */
export function DocShell({
  toolbar,
  editor,
  preview,
  onSample,
  onNew,
  onPrint,
  printLabel = 'Print / Save PDF',
  previewLabel = 'Live preview',
  previewNote = 'Saved on this device only',
  extraActions,
}: {
  toolbar?: ReactNode;
  editor: ReactNode;
  preview: ReactNode;
  onSample: () => void;
  onNew?: () => void;
  onPrint: () => void;
  printLabel?: string;
  previewLabel?: string;
  previewNote?: string;
  extraActions?: ReactNode;
}) {
  return (
    <ToolFrame className="!p-0">
      <div className="sticky top-[4.5rem] z-10 flex flex-wrap items-center gap-2 rounded-t-[var(--radius-lg)] border-b border-line bg-surface px-4 py-2.5">
        {toolbar}
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" className="ui-btn ui-btn-ghost" onClick={onSample}>
            <RotateCcw size={14} aria-hidden="true" /> Sample
          </button>
          {onNew && (
            <button type="button" className="ui-btn ui-btn-ghost" onClick={onNew}>
              <FilePlus size={14} aria-hidden="true" /> New
            </button>
          )}
          {extraActions}
          <button type="button" className="ui-btn" onClick={onPrint}>
            <Printer size={14} aria-hidden="true" /> {printLabel}
          </button>
        </div>
      </div>
      <div className="grid gap-5 p-3 sm:p-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @4xl:p-5">
        <div className="min-w-0 space-y-4">{editor}</div>
        <div className="min-w-0">
          <div className="@container @4xl:sticky @4xl:top-32">
            <p className="mb-2 flex items-center justify-between gap-2 text-[0.72rem] text-fg-3">
              <span className="font-semibold">{previewLabel}</span>
              <span>{previewNote}</span>
            </p>
            {preview}
          </div>
        </div>
      </div>
    </ToolFrame>
  );
}

/** Toolbar date input. */
export function ToolbarDate({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
      {label}
      <input type="date" className="ui-input !min-h-0 w-auto py-1" value={value} onChange={(e) => e.target.value && onChange(e.target.value)} />
    </label>
  );
}

/** Toolbar short text input (document numbers). */
export function ToolbarText({ label, value, onChange, width = 'w-28' }: { label: string; value: string; onChange: (v: string) => void; width?: string }) {
  return (
    <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
      {label}
      <input className={cx('ui-input !min-h-0 py-1 font-mono', width)} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
