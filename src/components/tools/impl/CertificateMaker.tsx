'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { Field, printNode, todayIso, useStoredState } from '../kit';
import { ColorSwatches, DocShell, LogoPicker, Section, useOrg, type Org } from '../doc';

/**
 * Certificate maker (D-082): achievement, appreciation, completion, participation and internship certificates in
 * four designs. Paste many names to print one certificate each (A4 landscape). Text sizes are container-relative,
 * so the screen preview and the printed page match.
 */

type Template = 'classic' | 'modern' | 'elegant' | 'minimal';

interface Preset {
  label: string;
  title: string;
  presented: string;
  text: string;
}

const PRESETS: Preset[] = [
  { label: 'Achievement', title: 'Certificate of Achievement', presented: 'This certificate is proudly presented to', text: 'for outstanding achievement and dedication in the Annual Science Exhibition 2026.' },
  { label: 'Appreciation', title: 'Certificate of Appreciation', presented: 'This certificate is presented to', text: 'in sincere appreciation of your valuable contribution and commitment to our team.' },
  { label: 'Completion', title: 'Certificate of Completion', presented: 'This is to certify that', text: 'has successfully completed the 8-week course in Digital Marketing Fundamentals.' },
  { label: 'Participation', title: 'Certificate of Participation', presented: 'This certificate is awarded to', text: 'for taking part in the Inter-School Quiz Competition 2026.' },
  { label: 'Internship', title: 'Internship Certificate', presented: 'This is to certify that', text: 'has completed an internship with us as a Web Development Intern from 1 June to 31 July 2026, and showed great enthusiasm and commitment throughout.' },
  { label: 'Employee award', title: 'Employee of the Month', presented: 'This award is presented to', text: 'for exceptional performance, teamwork and dedication.' },
  { label: 'Training', title: 'Certificate of Training', presented: 'This is to certify that', text: 'has attended and completed the two-day workshop on Workplace Safety and First Aid.' },
];

interface Draft {
  v: 1;
  template: Template;
  title: string;
  presented: string;
  names: string;
  text: string;
  date: string;
  sign1: string;
  sign1Title: string;
  sign2: string;
  sign2Title: string;
  color: string;
  numbered: boolean;
  prefix: string;
}

function sample(): Draft {
  const p = PRESETS[0]!;
  return {
    v: 1,
    template: 'classic',
    title: p.title,
    presented: p.presented,
    names: 'Ananya Sharma\nRohan Gupta\nMeera Iyer',
    text: p.text,
    date: todayIso(),
    sign1: 'Dr. S. K. Mehta',
    sign1Title: 'Principal',
    sign2: 'Kavita Rao',
    sign2Title: 'Event Coordinator',
    color: '#1d4ed8',
    numbered: true,
    prefix: 'CERT-2026-',
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && typeof (v as Draft).names === 'string' && typeof (v as Draft).template === 'string');

function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const SERIF = { fontFamily: "Georgia, 'Times New Roman', 'Noto Serif', serif" };

function Signatures({ d, color }: { d: Draft; color?: string }) {
  const sign = (name: string, title: string) =>
    name || title ? (
      <div className="min-w-[9em] text-center">
        <div className="mx-auto h-[1.8em]" />
        <p className="border-t pt-[0.25em] text-[0.62em] font-[700]" style={{ borderColor: color ?? 'rgb(14 14 18 / 0.45)' }}>
          {name}
        </p>
        <p className="text-[0.55em] text-[#63636b]">{title}</p>
      </div>
    ) : (
      <div className="min-w-[9em]" />
    );
  return { left: sign(d.sign1, d.sign1Title), right: sign(d.sign2, d.sign2Title) };
}

function Certificate({ d, org, name, no }: { d: Draft; org: Org; name: string; no: string }) {
  const c = d.color;
  const sig = Signatures({ d, color: d.template === 'elegant' ? '#b8862b' : undefined });
  const meta = (
    <div className="text-center text-[0.55em] text-[#4a4a52]">
      <p>{longDate(d.date)}</p>
      {d.numbered && <p className="mt-[0.1em] font-mono text-[0.9em] text-[#63636b]">{no}</p>}
    </div>
  );
  const logo = org.logo ? (
    // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
    <img src={org.logo} alt="" className="mx-auto max-h-[2.6em] max-w-[8em] object-contain" />
  ) : null;

  if (d.template === 'modern')
    return (
      <div className="cert-page relative overflow-hidden rounded-[0.4em] bg-white text-[#0e0e12] shadow-[var(--shadow-md)]">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[24%]" style={{ background: c, clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0 100%)' }} />
        <div aria-hidden="true" className="absolute inset-y-0 left-[19%] w-[9%] opacity-25" style={{ background: c, clipPath: 'polygon(40% 0, 100% 0, 60% 100%, 0 100%)' }} />
        <div className="absolute inset-y-[9%] left-[30%] right-[7%] flex flex-col">
          {org.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
            <img src={org.logo} alt="" className="max-h-[2.4em] max-w-[8em] self-start object-contain" />
          ) : (
            <p className="text-[0.7em] font-[800] uppercase tracking-[0.14em]" style={{ color: c }}>
              {org.name}
            </p>
          )}
          <p className="mt-[0.7em] text-[2.15em] font-[850] uppercase leading-[1.02] tracking-[-0.01em]">{d.title}</p>
          <div className="mt-[0.4em] h-[0.18em] w-[3.5em]" style={{ background: c }} />
          <p className="mt-[1.1em] text-[0.72em] uppercase tracking-[0.16em] text-[#63636b]">{d.presented}</p>
          <p className="mt-[0.2em] text-[2.3em] font-[800] leading-tight tracking-[-0.02em]" style={{ color: c }}>
            {name}
          </p>
          <p className="mt-[0.5em] max-w-[30em] text-[0.78em] leading-relaxed text-[#3f3f46]">{d.text}</p>
          <div className="mt-auto flex items-end justify-between gap-[1em]">
            {sig.left}
            {meta}
            {sig.right}
          </div>
        </div>
      </div>
    );

  if (d.template === 'elegant') {
    const gold = '#b8862b';
    return (
      <div className="cert-page relative overflow-hidden rounded-[0.4em] bg-[#fffaf0] text-[#2b2116] shadow-[var(--shadow-md)]">
        <div aria-hidden="true" className="absolute inset-[2.6%] border-[0.35em]" style={{ borderColor: gold }} />
        <div aria-hidden="true" className="absolute inset-[4.2%] border" style={{ borderColor: `${gold}aa` }} />
        {[
          'left-[2.6%] top-[2.6%]',
          'right-[2.6%] top-[2.6%] rotate-90',
          'bottom-[2.6%] right-[2.6%] rotate-180',
          'bottom-[2.6%] left-[2.6%] -rotate-90',
        ].map((pos) => (
          <svg key={pos} aria-hidden="true" viewBox="0 0 40 40" className={cx('absolute size-[3.2em]', pos)}>
            <path d="M2 2h22M2 2v22M8 8h10M8 8v10" stroke={gold} strokeWidth="2.2" fill="none" />
            <circle cx="8" cy="8" r="2.4" fill={gold} />
          </svg>
        ))}
        <div className="absolute inset-[9%] flex flex-col items-center text-center">
          {logo}
          {org.name && <p className="mt-[0.4em] text-[0.62em] font-[700] uppercase tracking-[0.2em] text-[#6b5434]">{org.name}</p>}
          <p className="mt-[0.5em] text-[2.1em] leading-tight" style={{ ...SERIF, color: gold }}>
            {d.title}
          </p>
          <p className="mt-[0.7em] text-[0.72em] italic text-[#6b5434]" style={SERIF}>
            {d.presented}
          </p>
          <p className="mt-[0.15em] border-b px-[1em] pb-[0.1em] text-[2.5em] italic leading-tight" style={{ ...SERIF, borderColor: `${gold}88` }}>
            {name}
          </p>
          <p className="mt-[0.6em] max-w-[34em] text-[0.76em] leading-relaxed text-[#4b3b26]" style={SERIF}>
            {d.text}
          </p>
          <div className="mt-auto flex w-full items-end justify-between gap-[1em]">
            {sig.left}
            <div className="flex flex-col items-center">
              <svg aria-hidden="true" viewBox="0 0 100 120" className="h-[3.6em]">
                <path d="M35 70 25 118l17-10 8 12 8-50z M65 70l10 48-17-10-8 12-8-50z" fill={`${gold}cc`} />
                <circle cx="50" cy="48" r="40" fill={gold} />
                <circle cx="50" cy="48" r="33" fill="none" stroke="#fffaf0" strokeWidth="1.6" strokeDasharray="3 2.4" />
                <path d="m50 30 5.3 10.8 11.9 1.7-8.6 8.4 2 11.8L50 57.1l-10.6 5.6 2-11.8-8.6-8.4 11.9-1.7z" fill="#fffaf0" />
              </svg>
              {meta}
            </div>
            {sig.right}
          </div>
        </div>
      </div>
    );
  }

  if (d.template === 'minimal')
    return (
      <div className="cert-page relative overflow-hidden rounded-[0.4em] bg-white text-[#0e0e12] shadow-[var(--shadow-md)]">
        <div aria-hidden="true" className="absolute inset-[3.5%] border border-[rgb(14_14_18/0.18)]" />
        <div className="absolute inset-[10%] flex flex-col items-center text-center">
          {logo ?? <p className="text-[0.62em] font-[700] uppercase tracking-[0.22em] text-[#63636b]">{org.name}</p>}
          <p className="mt-[1em] text-[0.7em] font-[700] uppercase tracking-[0.3em]" style={{ color: c }}>
            {d.title}
          </p>
          <p className="mt-[1.2em] text-[0.72em] text-[#63636b]">{d.presented}</p>
          <p className="mt-[0.2em] text-[2.6em] font-[300] leading-tight tracking-[-0.02em]">{name}</p>
          <div className="mt-[0.4em] h-px w-[6em]" style={{ background: c }} />
          <p className="mt-[0.8em] max-w-[32em] text-[0.76em] leading-relaxed text-[#3f3f46]">{d.text}</p>
          <div className="mt-auto flex w-full items-end justify-between gap-[1em]">
            {sig.left}
            {meta}
            {sig.right}
          </div>
        </div>
      </div>
    );

  // classic
  return (
    <div className="cert-page relative overflow-hidden rounded-[0.4em] bg-white text-[#0e0e12] shadow-[var(--shadow-md)]">
      <div aria-hidden="true" className="absolute inset-[2.4%] border-[0.55em] border-double" style={{ borderColor: c }} />
      <div aria-hidden="true" className="absolute inset-[5%] border" style={{ borderColor: `${c}66` }} />
      {['left-[3.6%] top-[5%]', 'right-[3.6%] top-[5%]', 'bottom-[5%] left-[3.6%]', 'bottom-[5%] right-[3.6%]'].map((pos) => (
        <span key={pos} aria-hidden="true" className={cx('absolute size-[0.9em] rotate-45', pos)} style={{ background: c }} />
      ))}
      <div className="absolute inset-[9%] flex flex-col items-center text-center">
        {logo}
        {org.name && <p className="mt-[0.35em] text-[0.62em] font-[700] uppercase tracking-[0.2em] text-[#4a4a52]">{org.name}</p>}
        <p className="mt-[0.5em] text-[2.05em] font-[700] uppercase leading-tight tracking-[0.06em]" style={{ ...SERIF, color: c }}>
          {d.title}
        </p>
        <p className="mt-[0.7em] text-[0.74em] italic text-[#4a4a52]" style={SERIF}>
          {d.presented}
        </p>
        <p className="mt-[0.15em] min-w-[55%] border-b border-[rgb(14_14_18/0.3)] pb-[0.1em] text-[2.5em] font-[700] italic leading-tight" style={SERIF}>
          {name}
        </p>
        <p className="mt-[0.6em] max-w-[34em] text-[0.76em] leading-relaxed text-[#3f3f46]">{d.text}</p>
        <div className="mt-auto flex w-full items-end justify-between gap-[1em]">
          {sig.left}
          {meta}
          {sig.right}
        </div>
      </div>
    </div>
  );
}

export default function CertificateMaker() {
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>('aan-tools-certificate', sample, isDraft);
  const [index, setIndex] = useState(0);
  const sheetRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));

  const names = d.names
    .split('\n')
    .map((n) => n.trim())
    .filter(Boolean)
    .slice(0, 200);
  const list = names.length ? names : ['Recipient name'];
  const shown = Math.min(index, list.length - 1);
  const no = (i: number) => `${d.prefix}${String(i + 1).padStart(3, '0')}`;
  const preset = PRESETS.find((p) => p.title === d.title)?.label ?? 'Custom';

  const editor = (
    <>
      <Section title="Certificate">
        <div className="grid gap-3">
          <Field label="Type">
            <select
              className="ui-input"
              value={preset}
              onChange={(e) => {
                const p = PRESETS.find((x) => x.label === e.target.value);
                if (p) patch({ title: p.title, presented: p.presented, text: p.text });
              }}
            >
              {PRESETS.map((p) => (
                <option key={p.label}>{p.label}</option>
              ))}
              <option>Custom</option>
            </select>
          </Field>
          <div className="grid gap-1">
            <span className="text-[0.7rem] font-semibold text-fg-3">Design</span>
            <Segmented
              label="Design"
              value={d.template}
              onChange={(v) => patch({ template: v })}
              options={[
                { value: 'classic', label: 'Classic' },
                { value: 'modern', label: 'Modern' },
                { value: 'elegant', label: 'Gold' },
                { value: 'minimal', label: 'Minimal' },
              ]}
            />
          </div>
          <Field label="Title">
            <input className="ui-input" value={d.title} onChange={(e) => patch({ title: e.target.value })} />
          </Field>
          <Field label="Line above the name">
            <input className="ui-input" value={d.presented} onChange={(e) => patch({ presented: e.target.value })} />
          </Field>
          <Field label="Text below the name">
            <textarea className="ui-input !min-h-[4.5rem] resize-y" value={d.text} onChange={(e) => patch({ text: e.target.value })} />
          </Field>
          <Field label="Date">
            <input type="date" className="ui-input" value={d.date} onChange={(e) => patch({ date: e.target.value })} />
          </Field>
        </div>
      </Section>
      <Section title="Recipients" aside={`${names.length} certificate${names.length === 1 ? '' : 's'}`}>
        <Field label="Names — one per line" hint="Paste a column from Excel or Google Sheets. Up to 200 names, one certificate each.">
          <textarea className="ui-input !min-h-[8rem] resize-y" value={d.names} onChange={(e) => patch({ names: e.target.value })} />
        </Field>
        <div className="mt-3 grid gap-3 @md:grid-cols-2">
          <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.numbered} onChange={(e) => patch({ numbered: e.target.checked })} />
            Number each certificate
          </label>
          {d.numbered && (
            <Field label="Number prefix">
              <input className="ui-input font-mono" value={d.prefix} onChange={(e) => patch({ prefix: e.target.value })} />
            </Field>
          )}
        </div>
      </Section>
      <Section title="Signatures, logo and colour">
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Left signature — name">
            <input className="ui-input" value={d.sign1} onChange={(e) => patch({ sign1: e.target.value })} />
          </Field>
          <Field label="Left signature — title">
            <input className="ui-input" value={d.sign1Title} onChange={(e) => patch({ sign1Title: e.target.value })} />
          </Field>
          <Field label="Right signature — name">
            <input className="ui-input" value={d.sign2} onChange={(e) => patch({ sign2: e.target.value })} />
          </Field>
          <Field label="Right signature — title">
            <input className="ui-input" value={d.sign2Title} onChange={(e) => patch({ sign2Title: e.target.value })} />
          </Field>
          <Field label="Organisation name" className="@md:col-span-2">
            <input className="ui-input" value={org.name} onChange={(e) => setOrg((o) => ({ ...o, name: e.target.value }))} />
          </Field>
          <div className="flex flex-wrap items-center justify-between gap-3 @md:col-span-2">
            <LogoPicker value={org.logo} onChange={(v) => setOrg((o) => ({ ...o, logo: v }))} />
            <ColorSwatches value={d.color} onChange={(v) => patch({ color: v })} />
          </div>
        </div>
      </Section>
    </>
  );

  return (
    <DocShell
      editor={editor}
      preview={
        <>
          <div className="@container w-full">
            <div className="text-[2.2cqi]">
              <Certificate d={d} org={org} name={list[shown]!} no={no(shown)} />
            </div>
          </div>
          {list.length > 1 && (
            <div className="mt-3 flex items-center justify-center gap-2 text-[0.75rem] text-fg-3">
              <button type="button" className="ui-icon-btn" onClick={() => setIndex(Math.max(0, shown - 1))} disabled={shown === 0} aria-label="Previous certificate">
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <span className="tabular-nums">
                {shown + 1} of {list.length} · {list[shown]}
              </span>
              <button type="button" className="ui-icon-btn" onClick={() => setIndex(Math.min(list.length - 1, shown + 1))} disabled={shown >= list.length - 1} aria-label="Next certificate">
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
          <div className="hidden">
            <div ref={sheetRef} className="cert-sheet">
              {list.map((n, i) => (
                <div key={`${n}-${i}`} className="@container w-full">
                  <div className="text-[2.2cqi]">
                    <Certificate d={d} org={org} name={n} no={no(i)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      }
      previewNote="A4 landscape · saved on this device"
      onSample={() => {
        setD(sample());
        setIndex(0);
      }}
      onPrint={() => printNode(sheetRef.current, 'paper', 'size: A4 landscape; margin: 0')}
      printLabel={list.length > 1 ? `Print ${list.length} certificates` : 'Print / Save PDF'}
    />
  );
}
