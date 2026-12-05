'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import QRCode from 'qrcode';
import { Camera, Plus, Trash, UserRound } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { Field, formatDocDate, printNode, readPhoto, todayIso, useStoredState } from '../kit';
import { ColorSwatches, DocShell, LogoPicker, Section, useOrg, type Org } from '../doc';

/**
 * ID card maker (D-082): employee, student, visitor and event cards at the standard CR80 size (85.6 × 54 mm),
 * portrait or landscape, with photo, QR code and a back side. Prints 9–10 cards per A4 sheet with cut lines;
 * backs are mirrored per row so double-sided prints line up.
 */

type CardType = 'employee' | 'student' | 'visitor' | 'event';
type Orientation = 'portrait' | 'landscape';

const TYPES: Record<CardType, { label: string; title: string; role: string; dept: string; extra: string }> = {
  employee: { label: 'Employee', title: 'EMPLOYEE ID CARD', role: 'Designation', dept: 'Department', extra: 'Joined' },
  student: { label: 'Student', title: 'STUDENT ID CARD', role: 'Class', dept: 'Parent', extra: 'Date of birth' },
  visitor: { label: 'Visitor', title: 'VISITOR PASS', role: 'Company', dept: 'To meet', extra: 'Date' },
  event: { label: 'Event', title: 'DELEGATE PASS', role: 'Organisation', dept: 'Category', extra: 'Access' },
};

interface Person {
  id: number;
  name: string;
  idNo: string;
  role: string;
  dept: string;
  blood: string;
  phone: string;
  extra: string;
  photo: string;
}

interface Draft {
  v: 1;
  type: CardType;
  orientation: Orientation;
  title: string;
  validTill: string;
  qr: boolean;
  back: boolean;
  backText: string;
  color: string;
  people: Person[];
  nextId: number;
}

const BLOOD = ['', 'A+', 'A−', 'B+', 'B−', 'O+', 'O−', 'AB+', 'AB−'];

function samplePeople(type: CardType): Person[] {
  if (type === 'student')
    return [
      { id: 1, name: 'Aarav Mishra', idNo: 'STU-2026-0342', role: 'Class 8 – A', dept: 'Mr. Rakesh Mishra', blood: 'B+', phone: '+91 98765 11111', extra: '12 Mar 2013', photo: '' },
      { id: 2, name: 'Diya Srivastava', idNo: 'STU-2026-0343', role: 'Class 8 – A', dept: 'Mrs. Pooja Srivastava', blood: 'O+', phone: '+91 98765 22222', extra: '04 Aug 2013', photo: '' },
    ];
  if (type === 'visitor') return [{ id: 1, name: 'Karan Malhotra', idNo: 'V-0912', role: 'Northwind Logistics', dept: 'Purchase team', blood: '', phone: '+91 98765 33333', extra: formatDocDate(todayIso()), photo: '' }];
  if (type === 'event') return [{ id: 1, name: 'Sana Qureshi', idNo: 'DEL-0457', role: 'Brightline Media', dept: 'Speaker', blood: '', phone: '', extra: 'All halls', photo: '' }];
  return [
    { id: 1, name: 'Rahul Verma', idNo: 'EMP-0217', role: 'Senior Developer', dept: 'Engineering', blood: 'B+', phone: '+91 98765 43210', extra: 'Jun 2024', photo: '' },
    { id: 2, name: 'Neha Kapoor', idNo: 'EMP-0218', role: 'Marketing Executive', dept: 'Marketing', blood: 'A+', phone: '+91 98765 43211', extra: 'Jul 2024', photo: '' },
  ];
}

function sample(type: CardType = 'employee'): Draft {
  const y = Number(todayIso().slice(0, 4));
  return {
    v: 1,
    type,
    orientation: 'portrait',
    title: TYPES[type].title,
    validTill: `${y + 1}-03-31`,
    qr: true,
    back: true,
    backText: 'This card is the property of the organisation and must be shown on request.\nIf found, please return it to the address above.',
    color: '#006A94',
    people: samplePeople(type),
    nextId: 10,
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).people) && typeof (v as Draft).type === 'string');

/** QR SVGs for a list of values, drawn in the browser. */
function useQrMap(values: string[]): Record<string, string> {
  const key = values.join('\u0001');
  const [state, setState] = useState<{ key: string; svgs: Record<string, string> }>({ key: '', svgs: {} });
  useEffect(() => {
    let alive = true;
    const list = key ? key.split('\u0001') : [];
    Promise.all(list.map((v) => (v ? QRCode.toString(v, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' }).then((s) => [v, s] as const) : Promise.resolve([v, ''] as const))))
      .then((entries) => alive && setState({ key, svgs: Object.fromEntries(entries) }))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [key]);
  return state.key === key ? state.svgs : {};
}

const qrValue = (p: Person, org: Org) => [p.name, p.idNo, org.name, p.phone].filter(Boolean).join(' | ');

function Photo({ src, className, color }: { src: string; className?: string; color: string }) {
  return (
    <div className={cx('overflow-hidden border-[0.14em] bg-[#e7e5e0]', className)} style={{ borderColor: color }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- the visitor's own photo, a local data URL
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        <div className="grid size-full place-items-center text-[#a8a29e]">
          <UserRound className="size-1/2" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function Front({ d, org, p, qr }: { d: Draft; org: Org; p: Person; qr?: string }) {
  const t = TYPES[d.type];
  const rows: [string, string][] = [
    [t.role, p.role],
    [t.dept, p.dept],
    [t.extra, p.extra],
    ['Blood group', p.blood],
    ['Phone', p.phone],
    ['Valid till', d.validTill ? formatDocDate(d.validTill) : ''],
  ];
  const shown = rows.filter(([, v]) => v);
  const logo = org.logo ? (
    // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
    <img src={org.logo} alt="" className="size-full object-contain" />
  ) : null;
  const header = (
    <div className="flex items-center gap-[0.5em] px-[0.8em] py-[0.55em] text-white" style={{ background: d.color }}>
      {logo && <div className="size-[2.3em] shrink-0 rounded-full bg-white p-[0.25em]">{logo}</div>}
      <p className="line-clamp-2 text-[0.95em] font-[800] leading-[1.15]">{org.name || 'Your organisation'}</p>
    </div>
  );
  const qrBox = d.qr && qr ? <div className="aspect-square bg-white [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: qr }} /> : null;

  if (d.orientation === 'landscape')
    return (
      <div className="relative flex aspect-[85.6/54] flex-col overflow-hidden rounded-[0.6em] bg-white text-[#0e0e12] shadow-[0_0_0_1px_rgb(14_14_18/0.12)]">
        <div className="flex items-center justify-between" style={{ background: d.color }}>
          {header}
          <p className="pr-[0.9em] text-[0.62em] font-[800] tracking-[0.14em] text-white/90">{d.title}</p>
        </div>
        <div className="flex flex-1 gap-[0.8em] px-[0.8em] py-[0.6em]">
          <Photo src={p.photo} color={d.color} className="aspect-[4/5] w-[26%] self-start rounded-[0.35em]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[1.25em] font-[800] leading-tight">{p.name || 'Name'}</p>
            {p.idNo && (
              <p className="text-[0.78em] font-[700]" style={{ color: d.color }}>
                ID {p.idNo}
              </p>
            )}
            <dl className="mt-[0.3em] grid gap-y-[0.05em] text-[0.68em] leading-snug">
              {shown.map(([k, v]) => (
                <div key={k} className="flex gap-[0.4em]">
                  <dt className="shrink-0 text-[#63636b]">{k}:</dt>
                  <dd className="truncate font-[650]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          {qrBox && <div className="w-[17%] self-end">{qrBox}</div>}
        </div>
        <div className="h-[0.35em]" style={{ background: d.color }} />
      </div>
    );

  return (
    <div className="relative flex aspect-[54/85.6] flex-col overflow-hidden rounded-[0.7em] bg-white text-[#0e0e12] shadow-[0_0_0_1px_rgb(14_14_18/0.12)]">
      {header}
      <p className="pt-[0.45em] text-center text-[0.6em] font-[800] tracking-[0.16em]" style={{ color: d.color }}>
        {d.title}
      </p>
      <Photo src={p.photo} color={d.color} className="mx-auto mt-[0.45em] aspect-[4/5] w-[40%] rounded-[0.45em]" />
      <p className="mt-[0.45em] truncate px-[0.6em] text-center text-[1.3em] font-[800] leading-tight">{p.name || 'Name'}</p>
      {p.idNo && (
        <p className="text-center text-[0.78em] font-[700]" style={{ color: d.color }}>
          ID {p.idNo}
        </p>
      )}
      <dl className="mx-[0.9em] mt-[0.4em] grid gap-y-[0.05em] text-[0.7em] leading-snug">
        {shown.map(([k, v]) => (
          <div key={k} className="flex gap-[0.4em]">
            <dt className="w-[5.6em] shrink-0 text-[#63636b]">{k}</dt>
            <dd className="truncate font-[650]">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex items-end justify-between gap-[0.6em] px-[0.9em] pb-[0.55em]">
        {qrBox ? <div className="w-[26%]">{qrBox}</div> : <span />}
        <p className="border-t border-[rgb(14_14_18/0.35)] px-[0.3em] pt-[0.15em] text-[0.55em] text-[#63636b]">Authorised signatory</p>
      </div>
      <div className="h-[0.4em]" style={{ background: d.color }} />
    </div>
  );
}

function Back({ d, org }: { d: Draft; org: Org }) {
  return (
    <div className={cx('relative flex flex-col items-center overflow-hidden rounded-[0.7em] bg-white px-[1em] pb-[1em] pt-[1.2em] text-center text-[#0e0e12] shadow-[0_0_0_1px_rgb(14_14_18/0.12)]', d.orientation === 'landscape' ? 'aspect-[85.6/54]' : 'aspect-[54/85.6]')}>
      <div className="absolute inset-x-0 top-0 h-[0.4em]" style={{ background: d.color }} />
      <div className="flex flex-1 flex-col items-center justify-center gap-[0.45em]">
        {org.logo && (
          // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
          <img src={org.logo} alt="" className="max-h-[3em] max-w-[8em] object-contain" />
        )}
        <p className="text-[1.15em] font-[800] leading-tight" style={{ color: d.color }}>
          {org.name || 'Your organisation'}
        </p>
        {org.address && <p className="text-[0.74em] leading-snug text-[#4a4a52]">{org.address}</p>}
        {(org.phone || org.website) && <p className="text-[0.74em] font-[650] text-[#3f3f46]">{[org.phone, org.website].filter(Boolean).join(' · ')}</p>}
        <div className="my-[0.3em] h-px w-[40%]" style={{ background: `${d.color}66` }} />
        <p className="whitespace-pre-line text-[0.7em] leading-snug text-[#3f3f46]">{d.backText}</p>
      </div>
      <p className="min-w-[60%] border-t border-[rgb(14_14_18/0.35)] pt-[0.15em] text-[0.58em] text-[#63636b]">Holder’s signature</p>
      <div className="absolute inset-x-0 bottom-0 h-[0.4em]" style={{ background: d.color }} />
    </div>
  );
}

const CARD_MM = { portrait: { w: 54, h: 85.6, cols: 3, rows: 3 }, landscape: { w: 85.6, h: 54, cols: 2, rows: 5 } };

export default function IdCardMaker() {
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>('aan-tools-id-card', () => sample(), isDraft);
  const [sel, setSel] = useState(0);
  const sheetRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const setPerson = (id: number, p: Partial<Person>) => setD((x) => ({ ...x, people: x.people.map((y) => (y.id === id ? { ...y, ...p } : y)) }));
  const t = TYPES[d.type];
  const qrs = useQrMap(d.qr ? d.people.map((p) => qrValue(p, org)) : []);
  const current = d.people[Math.min(sel, d.people.length - 1)];

  const mm = CARD_MM[d.orientation];
  const perPage = mm.cols * mm.rows;
  const pages: Person[][] = [];
  for (let i = 0; i < d.people.length; i += perPage) pages.push(d.people.slice(i, i + perPage));
  // Text scales with the card's width; a landscape card is wider, so it needs a smaller share.
  const fontSize = d.orientation === 'portrait' ? 'text-[4.6cqi]' : 'text-[3.1cqi]';
  // A little top padding keeps each sheet's dashed cut lines on its own page.
  const sheetStyle: CSSProperties = { display: 'grid', gridTemplateColumns: `repeat(${mm.cols}, ${mm.w}mm)`, gridAutoRows: `${mm.h}mm`, gap: '1mm', justifyContent: 'center', padding: '0.6mm 0' };
  const cell = (key: string, child: React.ReactNode) => (
    <div key={key} className="@container" style={{ width: `${mm.w}mm`, height: `${mm.h}mm`, outline: '0.2mm dashed #c4c4c4' }}>
      <div className={fontSize}>{child}</div>
    </div>
  );
  const previewSize = d.orientation === 'portrait' ? 'w-[13.5rem]' : 'w-[20rem]';

  const editor = (
    <>
      <Section title="Card">
        <div className="grid gap-3 @md:grid-cols-2">
          <div className="grid gap-1 @md:col-span-2">
            <span className="text-[0.7rem] font-semibold text-fg-3">Card for</span>
            <Segmented
              label="Card type"
              value={d.type}
              onChange={(v) => setD((x) => ({ ...x, type: v, title: TYPES[v].title, people: JSON.stringify(x.people) === JSON.stringify(samplePeople(x.type)) ? samplePeople(v) : x.people }))}
              options={(Object.keys(TYPES) as CardType[]).map((k) => ({ value: k, label: TYPES[k].label }))}
            />
          </div>
          <div className="grid gap-1">
            <span className="text-[0.7rem] font-semibold text-fg-3">Layout</span>
            <Segmented
              label="Layout"
              value={d.orientation}
              onChange={(v) => patch({ orientation: v })}
              options={[
                { value: 'portrait', label: 'Vertical' },
                { value: 'landscape', label: 'Horizontal' },
              ]}
            />
          </div>
          <Field label="Card title">
            <input className="ui-input" value={d.title} onChange={(e) => patch({ title: e.target.value })} />
          </Field>
          <Field label="Valid till (optional)">
            <input type="date" className="ui-input" value={d.validTill} onChange={(e) => patch({ validTill: e.target.value })} />
          </Field>
          <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.qr} onChange={(e) => patch({ qr: e.target.checked })} />
            QR code with name, ID and phone
          </label>
          <Field label="Organisation name" className="@md:col-span-2">
            <input className="ui-input" value={org.name} onChange={(e) => setOrg((o) => ({ ...o, name: e.target.value }))} />
          </Field>
          <div className="flex flex-wrap items-center justify-between gap-3 @md:col-span-2">
            <LogoPicker value={org.logo} onChange={(v) => setOrg((o) => ({ ...o, logo: v }))} />
            <ColorSwatches value={d.color} onChange={(v) => patch({ color: v })} />
          </div>
        </div>
      </Section>
      <Section title="People" aside={`${d.people.length} card${d.people.length === 1 ? '' : 's'}`}>
        <ul className="space-y-3">
          {d.people.map((p, i) => (
            <li key={p.id} className={cx('rounded-[0.7rem] border bg-bg p-3', i === sel ? 'border-[var(--brand-ink)]' : 'border-line')} onFocusCapture={() => setSel(i)}>
              <div className="flex items-start gap-3">
                <label className="group relative grid size-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-[0.6rem] border border-dashed border-line bg-surface text-fg-3" title="Add photo">
                  {p.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- the visitor's own photo, a local data URL
                    <img src={p.photo} alt="" className="size-full object-cover" />
                  ) : (
                    <Camera size={18} aria-hidden="true" />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    aria-label={`Photo for ${p.name || `person ${i + 1}`}`}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      const url = await readPhoto(file, 300, 375);
                      if (url) setPerson(p.id, { photo: url });
                    }}
                  />
                </label>
                <div className="grid flex-1 gap-2 @md:grid-cols-2">
                  <Field label="Name">
                    <input className="ui-input" value={p.name} onChange={(e) => setPerson(p.id, { name: e.target.value })} />
                  </Field>
                  <Field label="ID number">
                    <input className="ui-input" value={p.idNo} onChange={(e) => setPerson(p.id, { idNo: e.target.value })} />
                  </Field>
                </div>
                <button type="button" className="ui-icon-btn" onClick={() => setD((x) => ({ ...x, people: x.people.filter((y) => y.id !== p.id) }))} aria-label={`Remove ${p.name || 'card'}`}>
                  <Trash size={15} aria-hidden="true" />
                </button>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 @md:grid-cols-3">
                <Field label={t.role}>
                  <input className="ui-input" value={p.role} onChange={(e) => setPerson(p.id, { role: e.target.value })} />
                </Field>
                <Field label={t.dept}>
                  <input className="ui-input" value={p.dept} onChange={(e) => setPerson(p.id, { dept: e.target.value })} />
                </Field>
                <Field label={t.extra}>
                  <input className="ui-input" value={p.extra} onChange={(e) => setPerson(p.id, { extra: e.target.value })} />
                </Field>
                <Field label="Blood group">
                  <select className="ui-input" value={p.blood} onChange={(e) => setPerson(p.id, { blood: e.target.value })}>
                    {BLOOD.map((b) => (
                      <option key={b} value={b}>
                        {b || '—'}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Phone">
                  <input className="ui-input" value={p.phone} onChange={(e) => setPerson(p.id, { phone: e.target.value })} />
                </Field>
                {p.photo && (
                  <button type="button" className="ui-btn ui-btn-ghost self-end" onClick={() => setPerson(p.id, { photo: '' })}>
                    Remove photo
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="ui-btn mt-3"
          disabled={d.people.length >= 30}
          onClick={() => {
            setD((x) => ({ ...x, nextId: x.nextId + 1, people: [...x.people, { id: x.nextId, name: '', idNo: '', role: '', dept: '', blood: '', phone: '', extra: '', photo: '' }] }));
            setSel(d.people.length);
          }}
        >
          <Plus size={14} aria-hidden="true" /> Add person
        </button>
        <p className="mt-2 text-[0.68rem] text-fg-3">Photos are shrunk and kept on this device only. Up to 30 cards at a time.</p>
      </Section>
      <Section title="Back of the card" open={false}>
        <div className="grid gap-3">
          <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.back} onChange={(e) => patch({ back: e.target.checked })} />
            Print the back side too (for double-sided printing)
          </label>
          <Field label="Text on the back">
            <textarea className="ui-input !min-h-[4.5rem] resize-y" value={d.backText} onChange={(e) => patch({ backText: e.target.value })} />
          </Field>
          <Field label="Address on the back">
            <textarea className="ui-input !min-h-[3.2rem] resize-y" value={org.address} onChange={(e) => setOrg((o) => ({ ...o, address: e.target.value }))} />
          </Field>
        </div>
      </Section>
    </>
  );

  return (
    <DocShell
      editor={editor}
      preview={
        <>
          <div className="flex flex-wrap items-start justify-center gap-4 rounded-[0.85rem] bg-[#e9e7e2] p-5">
            {current ? (
              <>
                <figure className={cx('@container', previewSize)}>
                  <div className={fontSize}>
                    <Front d={d} org={org} p={current} qr={qrs[qrValue(current, org)]} />
                  </div>
                  <figcaption className="mt-1.5 text-center text-[0.68rem] text-fg-3">Front</figcaption>
                </figure>
                {d.back && (
                  <figure className={cx('@container', previewSize)}>
                    <div className={fontSize}>
                      <Back d={d} org={org} />
                    </div>
                    <figcaption className="mt-1.5 text-center text-[0.68rem] text-fg-3">Back</figcaption>
                  </figure>
                )}
              </>
            ) : (
              <p className="py-10 text-[0.8rem] text-fg-3">Add a person to see the card.</p>
            )}
          </div>
          {d.people.length > 1 && (
            <div className="mt-3 flex flex-wrap justify-center gap-1.5" role="group" aria-label="Preview card">
              {d.people.map((p, i) => (
                <button key={p.id} type="button" className="ui-chip" aria-pressed={i === sel} onClick={() => setSel(i)}>
                  {p.name || `Card ${i + 1}`}
                </button>
              ))}
            </div>
          )}
          <p className="mt-2 text-center text-[0.7rem] text-fg-3">
            Standard card size 85.6 × 54 mm · {perPage} per A4 sheet{d.back ? ' · backs print on the next page' : ''}
          </p>
          <div className="hidden">
            <div ref={sheetRef}>
              {pages.map((pg, pi) => (
                <div key={`f${pi}`} className={cx('tool-print-sheet', (pi < pages.length - 1 || d.back) && 'doc-break')} style={sheetStyle}>
                  {pg.map((p) => cell(`f${p.id}`, <Front d={d} org={org} p={p} qr={qrs[qrValue(p, org)]} />))}
                </div>
              ))}
              {d.back &&
                pages.map((pg, pi) => {
                  // Mirror each row so the backs land behind their fronts when the sheet is flipped on its long edge.
                  const rows: (Person | null)[] = [];
                  for (let r = 0; r < Math.ceil(pg.length / mm.cols); r++) {
                    const row: (Person | null)[] = pg.slice(r * mm.cols, r * mm.cols + mm.cols);
                    while (row.length < mm.cols) row.push(null);
                    rows.push(...row.reverse());
                  }
                  return (
                    <div key={`b${pi}`} className={cx('tool-print-sheet', pi < pages.length - 1 && 'doc-break')} style={sheetStyle}>
                      {rows.map((p, i) => (p ? cell(`b${p.id}`, <Back d={d} org={org} />) : <div key={`e${i}`} />))}
                    </div>
                  );
                })}
            </div>
          </div>
        </>
      }
      previewNote="CR80 card · saved on this device"
      onSample={() => setD(sample(d.type))}
      onPrint={() => printNode(sheetRef.current, 'sheet')}
      printLabel={d.people.length > 1 ? `Print ${d.people.length} cards` : 'Print / Save PDF'}
    />
  );
}
