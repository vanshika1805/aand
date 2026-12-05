'use client';

import { useRef, type ReactNode } from 'react';
import { MessageCircle, PencilLine, RotateCcw } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Field, NumberInput, money, num, printNode, todayIso, useStoredState } from '../kit';
import { DocShell, LetterFooter, Letterhead, OrgEditor, Paper, Section, SignBlock, ToolbarDate, ToolbarText, useOrg, type Org } from '../doc';

/**
 * Letter maker (D-082): offer letters, experience certificates, relieving letters, payment reminders and a plain
 * letterhead, all on the visitor's own letterhead. The wording is generated from the fields and can be edited
 * freely; everything stays on this device.
 */

type Kind = 'offer' | 'experience' | 'relieving' | 'reminder' | 'letterhead';

interface FieldDef {
  key: string;
  label: string;
  type?: 'text' | 'date' | 'money' | 'textarea' | 'select' | 'number' | 'check';
  options?: string[];
  hint?: string;
  wide?: boolean;
}

interface Draft {
  v: 1;
  date: string;
  ref: string;
  to: string;
  toAddress: string;
  f: Record<string, string>;
  subject: string | null;
  body: string | null;
}

interface Ctx {
  f: Record<string, string>;
  d: Draft;
  org: Org;
  date: (iso: string) => string;
  amount: (n: string) => string;
}

const CURRENCIES = ['INR', 'USD', 'GBP', 'EUR', 'AED', 'CAD', 'AUD', 'SGD'];
const CONDUCT = [
  'sincere, hard-working and dependable',
  'a dedicated professional and a reliable member of the team',
  'honest, punctual and committed to the work',
  'a quick learner who consistently delivered high-quality work',
];
const DUES = [
  'The full and final settlement has been completed, and no dues are pending from either side.',
  'The full and final settlement will be paid within two working days, as the Code on Wages, 2019 requires.',
  'The full and final settlement will be processed with the next payroll cycle.',
];
const TONES = ['Friendly reminder', 'Second reminder', 'Final notice'];

/** Ends a sentence after a name without doubling the full stop ("… Pvt. Ltd."). */
const dot = (s: string) => (s.trim().endsWith('.') ? s.trim() : `${s.trim()}.`);

const HONORIFIC = /^(mr|mrs|ms|miss|mx|dr|shri|smt|sri|kumari|prof)\.?$/i;
function firstName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  while (parts.length > 1 && HONORIFIC.test(parts[0]!)) parts.shift();
  return parts[0] || 'Sir/Madam';
}

function longDate(iso: string, locale: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso || '—';
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function daysBetween(fromIso: string, toIso: string): number {
  const a = Date.parse(`${fromIso}T00:00:00Z`);
  const b = Date.parse(`${toIso}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

const numbered = (items: (string | false | undefined)[]) =>
  items
    .filter((x): x is string => Boolean(x))
    .map((x, i) => `${i + 1}. ${x}`)
    .join('\n');

interface KindConfig {
  heading?: string;
  /** Recipient label in the editor */
  toLabel: string;
  /** "To," block on the letter */
  toBlock: boolean;
  fields: FieldDef[];
  sample: () => { to: string; toAddress: string; f: Record<string, string> };
  refPrefix: string;
  subject: (c: Ctx) => string;
  body: (c: Ctx) => string;
  accept?: boolean;
}

const KINDS: Record<Kind, KindConfig> = {
  offer: {
    toLabel: 'Candidate',
    toBlock: true,
    refPrefix: 'OL',
    fields: [
      { key: 'position', label: 'Position' },
      { key: 'department', label: 'Department / team' },
      { key: 'location', label: 'Work location' },
      { key: 'joining', label: 'Joining date', type: 'date' },
      { key: 'currency', label: 'Currency', type: 'select', options: CURRENCIES },
      { key: 'ctc', label: 'Annual salary (CTC)', type: 'money', hint: 'In India, the yearly cost to company.' },
      { key: 'probation', label: 'Probation (months)', type: 'number', hint: 'Leave empty if there is none.' },
      { key: 'notice', label: 'Notice period', hint: 'For example “30 days” or “two months”.' },
      { key: 'hours', label: 'Working hours', wide: true },
      { key: 'manager', label: 'Reports to' },
      { key: 'acceptBy', label: 'Accept by', type: 'date' },
      { key: 'extra', label: 'More terms (one per line, optional)', type: 'textarea', wide: true },
    ],
    sample: () => ({
      to: 'Rahul Verma',
      toAddress: '14 Park Road, Aliganj, Lucknow 226024',
      f: {
        position: 'Senior Frontend Developer',
        department: 'Engineering',
        location: 'Lucknow',
        joining: shift(todayIso(), 21),
        currency: 'INR',
        ctc: '1200000',
        probation: '6',
        notice: '30 days',
        hours: '10:00 am to 6:30 pm, Monday to Friday',
        manager: 'Anjali Mehta, Engineering Lead',
        acceptBy: shift(todayIso(), 7),
        extra: '',
      },
    }),
    subject: (c) => `Offer of employment${c.f.position ? ` — ${c.f.position}` : ''}`,
    body: (c) => {
      const { f, org } = c;
      const name = org.name || 'our company';
      const inr = (f.currency || 'INR') === 'INR';
      const salary = num(f.ctc) > 0 ? (inr ? `an annual cost to company (CTC) of ${c.amount(f.ctc!)}, paid monthly, subject to applicable taxes and statutory deductions` : `an annual base salary of ${c.amount(f.ctc!)}, paid in line with our payroll schedule and subject to applicable taxes`) : '';
      const extra = (f.extra || '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => l.replace(/[.;]?$/, '.'));
      return [
        `Dear ${firstName(c.d.to)},`,
        `We are pleased to offer you the position of ${f.position || '[position]'}${f.department ? ` in the ${f.department} team` : ''} at ${dot(name)} We enjoyed getting to know you and believe you will be a great addition to the team.`,
        'The main terms of this offer are:',
        numbered([
          f.joining && `Joining date: ${c.date(f.joining)}${f.location ? `, at our ${f.location} office` : ''}.`,
          salary && `Salary: ${salary}.`,
          num(f.probation || '') > 0 && `Probation: ${num(f.probation || '')} months from your joining date. Your employment will be confirmed in writing when you complete it successfully.`,
          f.hours && `Working hours: ${f.hours}.`,
          f.manager && `Reporting to: ${f.manager}.`,
          f.notice && `Notice period: ${f.notice} in writing from either side, or salary in place of notice.`,
          'Confidentiality: you will keep the company’s confidential information private, during and after your employment.',
          ...extra,
        ]),
        `This offer depends on satisfactory verification of your documents and references.${f.acceptBy ? ` Please sign and return a copy of this letter by ${c.date(f.acceptBy)} to confirm that you accept it.` : ' Please sign and return a copy of this letter to confirm that you accept it.'}`,
        `We look forward to welcoming you to ${dot(name)}`,
      ].join('\n\n');
    },
    accept: true,
  },
  experience: {
    heading: 'EXPERIENCE CERTIFICATE',
    toLabel: 'Employee',
    toBlock: false,
    refPrefix: 'EXP',
    fields: [
      { key: 'employeeId', label: 'Employee ID (optional)' },
      { key: 'designation', label: 'Designation' },
      { key: 'department', label: 'Department (optional)' },
      { key: 'from', label: 'Worked from', type: 'date' },
      { key: 'until', label: 'Worked until', type: 'date', hint: 'Leave empty if they still work here.' },
      { key: 'duties', label: 'Main responsibilities (one per line, optional)', type: 'textarea', wide: true },
      { key: 'conduct', label: 'How you describe them', type: 'select', options: CONDUCT, wide: true },
    ],
    sample: () => ({
      to: 'Ms. Neha Kapoor',
      toAddress: '',
      f: {
        employeeId: 'EMP-0217',
        designation: 'Digital Marketing Executive',
        department: 'Marketing',
        from: '2023-07-03',
        until: shift(todayIso(), -10),
        duties: 'Planning and running social media campaigns\nManaging Google and Meta ad accounts\nPreparing monthly performance reports',
        conduct: CONDUCT[0]!,
      },
    }),
    subject: () => '',
    body: (c) => {
      const { f, org, d } = c;
      const first = firstName(d.to);
      const duties = (f.duties || '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      return [
        'TO WHOM IT MAY CONCERN',
        `This is to certify that ${d.to || '[employee name]'}${f.employeeId ? ` (Employee ID: ${f.employeeId})` : ''} ${f.until ? 'worked' : 'has been working'} with ${org.name || 'our organisation'} as ${f.designation || '[designation]'}${f.department ? ` in the ${f.department} department` : ''} from ${f.from ? c.date(f.from) : '[start date]'} ${f.until ? `to ${c.date(f.until)}` : 'till date'}.`,
        duties.length ? `During this period, ${first} was responsible for:\n${duties.map((x) => `•  ${x}`).join('\n')}` : '',
        `We found ${first} to be ${f.conduct || CONDUCT[0]}. ${f.until ? `We wish ${first} every success in the future.` : 'This certificate is issued on request.'}`,
      ]
        .filter(Boolean)
        .join('\n\n');
    },
  },
  relieving: {
    toLabel: 'Employee',
    toBlock: true,
    refPrefix: 'REL',
    fields: [
      { key: 'employeeId', label: 'Employee ID (optional)' },
      { key: 'designation', label: 'Designation' },
      { key: 'department', label: 'Department (optional)' },
      { key: 'joined', label: 'Date of joining', type: 'date' },
      { key: 'resigned', label: 'Resignation letter dated', type: 'date' },
      { key: 'lastDay', label: 'Last working day', type: 'date' },
      { key: 'dues', label: 'Settlement', type: 'select', options: DUES, wide: true },
      { key: 'handover', label: 'Confirm company property was returned', type: 'check', wide: true },
    ],
    sample: () => ({
      to: 'Mr. Arjun Singh',
      toAddress: 'B-45, Indira Nagar, Lucknow 226016',
      f: {
        employeeId: 'EMP-0142',
        designation: 'Accounts Executive',
        department: 'Finance',
        joined: '2022-04-11',
        resigned: shift(todayIso(), -40),
        lastDay: shift(todayIso(), -10),
        dues: DUES[0]!,
        handover: 'yes',
      },
    }),
    subject: (c) => `Relieving letter${c.f.employeeId ? ` — Employee ID ${c.f.employeeId}` : ''}`,
    body: (c) => {
      const { f, org } = c;
      return [
        `Dear ${firstName(c.d.to)},`,
        `This is with reference to your resignation letter dated ${f.resigned ? c.date(f.resigned) : '[date]'}. Your resignation has been accepted, and you are relieved from your duties as ${f.designation || '[designation]'}${f.department ? ` in the ${f.department} department` : ''} at the close of working hours on ${f.lastDay ? c.date(f.lastDay) : '[last working day]'}.`,
        `Your employment with ${org.name || 'our organisation'} was from ${f.joined ? c.date(f.joined) : '[joining date]'} to ${f.lastDay ? c.date(f.lastDay) : '[last working day]'}. ${f.dues || DUES[0]}${f.handover === 'yes' ? ' We confirm that you have returned all company property and documents in your charge.' : ''}`,
        'We thank you for your contribution and wish you success in your future career.',
      ].join('\n\n');
    },
  },
  reminder: {
    toLabel: 'Client',
    toBlock: true,
    refPrefix: 'PR',
    fields: [
      { key: 'tone', label: 'Reminder', type: 'select', options: TONES, wide: true },
      { key: 'invoice', label: 'Invoice number' },
      { key: 'invoiceDate', label: 'Invoice date', type: 'date' },
      { key: 'currency', label: 'Currency', type: 'select', options: CURRENCIES },
      { key: 'amount', label: 'Amount due', type: 'money' },
      { key: 'due', label: 'Due date', type: 'date' },
      { key: 'phone', label: 'Client WhatsApp number (optional)', hint: 'With country code, e.g. 91 98765 43210.' },
      { key: 'payment', label: 'How to pay', type: 'textarea', wide: true },
      { key: 'msme', label: 'We are a registered micro or small enterprise (Udyam) — cite the 45-day rule', type: 'check', wide: true },
      { key: 'udyam', label: 'Udyam registration number (optional)', wide: true },
    ],
    sample: () => ({
      to: 'Mr. Vikas Gupta, Gupta Traders',
      toAddress: 'Aminabad, Lucknow 226018',
      f: {
        tone: TONES[0]!,
        invoice: 'INV/2026-27/0042',
        invoiceDate: shift(todayIso(), -45),
        currency: 'INR',
        amount: '48500',
        due: shift(todayIso(), -15),
        phone: '',
        payment: 'UPI: yourcompany@bank\nBank transfer: Your Bank · A/c 1234567890 · IFSC ABCD0001234',
        msme: '',
        udyam: '',
      },
    }),
    subject: (c) => {
      const { f } = c;
      const late = daysBetween(f.due || '', c.d.date);
      if (f.tone === TONES[2]) return `Final notice: invoice ${f.invoice || ''} — ${c.amount(f.amount || '0')} overdue`;
      if (f.tone === TONES[1]) return `Second reminder: invoice ${f.invoice || ''}${late > 0 ? ` is ${late} days overdue` : ''}`;
      return `Payment reminder: invoice ${f.invoice || ''}${f.due ? ` due ${c.date(f.due)}` : ''}`;
    },
    body: (c) => {
      const { f } = c;
      const late = daysBetween(f.due || '', c.d.date);
      const inv = `invoice ${f.invoice || '[number]'}${f.invoiceDate ? ` dated ${c.date(f.invoiceDate)}` : ''} for ${c.amount(f.amount || '0')}`;
      const status = late > 0 ? `was due on ${c.date(f.due!)} and is now ${late} day${late === 1 ? '' : 's'} overdue` : f.due ? `is due on ${c.date(f.due)}` : 'is due for payment';
      const pay = f.payment ? `Payment details:\n${f.payment}` : '';
      const msme =
        f.msme === 'yes'
          ? `As a micro or small enterprise registered under Udyam${f.udyam ? ` (${f.udyam})` : ''}, we are entitled under sections 15 and 16 of the MSMED Act, 2006 to payment within 45 days of acceptance, and to compound interest at three times the bank rate notified by the RBI on any payment made later.`
          : '';
      const parts =
        f.tone === TONES[2]
          ? [
              `Dear ${firstName(c.d.to)},`,
              `Despite our earlier reminders, ${inv} remains unpaid. It ${status}.`,
              'This is our final notice. Please pay the full amount within 7 days of the date of this letter. If we do not receive it by then, we may pause further work and supplies and take steps to recover the amount, including legal action, without further notice.',
              msme,
              pay,
              `If you have already paid, please share the payment reference so we can update our records.`,
            ]
          : f.tone === TONES[1]
            ? [
                `Dear ${firstName(c.d.to)},`,
                `Our records show that ${inv} is still unpaid. It ${status}. We sent a reminder earlier but have not yet received the payment.`,
                'Please arrange the payment within 7 days, or tell us if there is a problem with the invoice so we can resolve it quickly.',
                msme,
                pay,
              ]
            : [
                `Dear ${firstName(c.d.to)},`,
                `I hope you are well. This is a friendly reminder that ${inv} ${status}.`,
                'If you have already made the payment, please ignore this letter, and thank you. Otherwise, we would be grateful if you could arrange it at the earliest.',
                msme,
                pay,
                `Please let us know if you have any questions about the invoice.`,
              ];
      return parts.filter(Boolean).join('\n\n');
    },
  },
  letterhead: {
    toLabel: 'Addressed to (optional)',
    toBlock: true,
    refPrefix: 'REF',
    fields: [],
    sample: () => ({ to: '', toAddress: '', f: { showDate: 'yes' } }),
    subject: () => '',
    body: () => '',
  },
};

function shift(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function sampleDraft(kind: Kind): Draft {
  const s = KINDS[kind].sample();
  const year = todayIso().slice(0, 4);
  return { v: 1, date: todayIso(), ref: `${KINDS[kind].refPrefix}/${year}/001`, to: s.to, toAddress: s.toAddress, f: s.f, subject: null, body: null };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && typeof (v as Draft).f === 'object' && typeof (v as Draft).date === 'string');

/** Renders letter text: blank lines split paragraphs, single line breaks are kept. */
function Paragraphs({ text, heading }: { text: string; heading?: boolean }) {
  const blocks = text.split(/\n{2,}/).filter((b) => b.trim());
  return (
    <div className="mt-[1.1em] space-y-[0.85em]">
      {blocks.map((b, i) =>
        heading && b.trim() === 'TO WHOM IT MAY CONCERN' ? (
          <p key={i} className="text-center font-[750] tracking-[0.08em]">
            {b}
          </p>
        ) : (
          <p key={i} className="whitespace-pre-line">
            {b}
          </p>
        ),
      )}
    </div>
  );
}

export default function LetterMaker({ kind: kindProp }: { kind: string }) {
  const kind: Kind = (['offer', 'experience', 'relieving', 'reminder', 'letterhead'] as const).find((k) => k === kindProp) ?? 'offer';
  const cfg = KINDS[kind];
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>(`aan-tools-letter-${kind}`, () => sampleDraft(kind), isDraft);
  const paperRef = useRef<HTMLDivElement>(null);

  const currency = d.f.currency || 'INR';
  const locale = currency === 'USD' ? 'en-US' : 'en-IN';
  const ctx: Ctx = {
    f: d.f,
    d,
    org,
    date: (iso) => longDate(iso, locale),
    amount: (n) => money(num(n), currency, num(n) % 1 ? 2 : 0),
  };
  const subject = d.subject ?? cfg.subject(ctx);
  const generated = cfg.body(ctx);
  const body = d.body ?? generated;
  const setF = (k: string, v: string) => setD((p) => ({ ...p, f: { ...p.f, [k]: v } }));
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const isLetterhead = kind === 'letterhead';
  const showDate = !isLetterhead || d.f.showDate === 'yes';

  // ── Send (payment reminders) ──
  const late = daysBetween(d.f.due || '', d.date);
  const firstLinePay = (d.f.payment || '').split('\n')[0]?.trim();
  const waText =
    kind === 'reminder'
      ? d.f.tone === TONES[2]
        ? `Hi ${firstName(d.to)}, final reminder: invoice ${d.f.invoice} for ${ctx.amount(d.f.amount || '0')} is ${Math.max(late, 0)} days overdue. Please pay within 7 days to avoid further action.${firstLinePay ? ` ${firstLinePay}.` : ''} — ${org.name}`
        : d.f.tone === TONES[1]
          ? `Hi ${firstName(d.to)}, invoice ${d.f.invoice} for ${ctx.amount(d.f.amount || '0')} is now ${Math.max(late, 0)} days overdue${d.f.due ? ` (due ${ctx.date(d.f.due)})` : ''}. Could you please arrange the payment this week?${firstLinePay ? ` ${firstLinePay}.` : ''} Thank you — ${org.name}`
          : `Hi ${firstName(d.to)}, a friendly reminder that invoice ${d.f.invoice} for ${ctx.amount(d.f.amount || '0')} ${late > 0 ? `was due on ${ctx.date(d.f.due!)}` : `is due on ${d.f.due ? ctx.date(d.f.due) : 'soon'}`}.${firstLinePay ? ` ${firstLinePay}.` : ''} Please ignore this if you have already paid. Thank you! — ${org.name}`
      : '';
  const emailText = `Subject: ${subject}\n\n${body}\n\nRegards,\n${org.signName}${org.signTitle ? `\n${org.signTitle}` : ''}\n${org.name}${org.phone ? `\n${org.phone}` : ''}`;
  const waDigits = (d.f.phone || '').replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits.length >= 10 ? waDigits : ''}?text=${encodeURIComponent(waText)}`;

  const renderField = (fd: FieldDef): ReactNode => {
    const value = d.f[fd.key] ?? '';
    const wide = fd.wide || fd.type === 'textarea' ? '@md:col-span-2' : undefined;
    if (fd.type === 'check')
      return (
        <label key={fd.key} className={cx('flex items-start gap-2 text-[0.78rem] text-fg-2', wide)}>
          <input type="checkbox" className="mt-0.5 size-4 accent-[var(--brand-ink)]" checked={value === 'yes'} onChange={(e) => setF(fd.key, e.target.checked ? 'yes' : '')} />
          {fd.label}
        </label>
      );
    return (
      <Field key={fd.key} label={fd.label} hint={fd.hint} className={wide}>
        {fd.type === 'select' ? (
          <select className="ui-input" value={value} onChange={(e) => setF(fd.key, e.target.value)}>
            {fd.options!.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : fd.type === 'textarea' ? (
          <textarea className="ui-input !min-h-[4.2rem] resize-y" value={value} onChange={(e) => setF(fd.key, e.target.value)} />
        ) : fd.type === 'money' ? (
          <NumberInput value={value} onChange={(v) => setF(fd.key, v)} prefix={currency === 'INR' ? '₹' : currency === 'USD' || currency === 'CAD' || currency === 'AUD' || currency === 'SGD' ? '$' : currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : undefined} />
        ) : fd.type === 'number' ? (
          <NumberInput value={value} onChange={(v) => setF(fd.key, v)} />
        ) : (
          <input className="ui-input" type={fd.type === 'date' ? 'date' : 'text'} value={value} onChange={(e) => setF(fd.key, e.target.value)} />
        )}
      </Field>
    );
  };

  const editor = (
    <>
      <OrgEditor org={org} setOrg={setOrg} showStyle open={isLetterhead ? true : undefined} />
      {!isLetterhead && (
        <Section title={cfg.toLabel}>
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Name" className={cfg.toBlock ? undefined : '@md:col-span-2'}>
              <input className="ui-input" value={d.to} onChange={(e) => patch({ to: e.target.value })} />
            </Field>
            {cfg.toBlock && (
              <Field label="Address (optional)">
                <input className="ui-input" value={d.toAddress} onChange={(e) => patch({ toAddress: e.target.value })} />
              </Field>
            )}
          </div>
        </Section>
      )}
      {cfg.fields.length > 0 && (
        <Section title="Details">
          <div className="grid gap-3 @md:grid-cols-2">{cfg.fields.map(renderField)}</div>
          {d.body !== null && <p className="mt-3 rounded-[0.6rem] bg-[color-mix(in_oklab,var(--brand)_10%,#fff)] px-3 py-2 text-[0.72rem] text-fg-2">You have edited the wording, so changes here no longer update the letter text. Use “Back to template” to regenerate it.</p>}
        </Section>
      )}
      <Section title={isLetterhead ? 'Letter (optional)' : 'Wording'}>
        <div className="grid gap-3">
          {isLetterhead ? (
            <>
              <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
                <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.f.showDate === 'yes'} onChange={(e) => setF('showDate', e.target.checked ? 'yes' : '')} />
                Show reference number and date
              </label>
              <Field label="Addressed to (optional)">
                <textarea className="ui-input !min-h-[3.2rem] resize-y" value={d.to} onChange={(e) => patch({ to: e.target.value })} placeholder={'Name\nAddress'} />
              </Field>
              <Field label="Subject (optional)">
                <input className="ui-input" value={d.subject ?? ''} onChange={(e) => patch({ subject: e.target.value })} />
              </Field>
              <Field label="Letter text" hint="Leave empty to print a blank letterhead.">
                <textarea className="ui-input !min-h-[10rem] resize-y" value={d.body ?? ''} onChange={(e) => patch({ body: e.target.value })} placeholder="Dear …" />
              </Field>
            </>
          ) : (
            <>
              {cfg.subject(ctx) !== '' && (
                <Field label="Subject">
                  <input className="ui-input" value={subject} onChange={(e) => patch({ subject: e.target.value })} />
                </Field>
              )}
              {d.body === null ? (
                <button type="button" className="ui-btn ui-btn-ghost justify-self-start" onClick={() => patch({ body: generated })}>
                  <PencilLine size={14} aria-hidden="true" /> Edit the wording
                </button>
              ) : (
                <>
                  <Field label="Letter text" hint="Blank lines start a new paragraph.">
                    <textarea className="ui-input !min-h-[16rem] resize-y" value={d.body} onChange={(e) => patch({ body: e.target.value })} />
                  </Field>
                  <button type="button" className="ui-btn ui-btn-ghost justify-self-start" onClick={() => patch({ body: null, subject: null })}>
                    <RotateCcw size={14} aria-hidden="true" /> Back to template
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </Section>
      {kind === 'reminder' && (
        <Section title="Send it as an email or WhatsApp">
          <div className="grid gap-3">
            <div className="rounded-[0.7rem] border border-line bg-bg p-3">
              <p className="text-[0.7rem] font-semibold text-fg-3">WhatsApp message</p>
              <p className="mt-1 whitespace-pre-line text-[0.8rem]">{waText}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <CopyButton text={waText} label="Copy message" ghost />
                <a className="ui-btn" href={waHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={14} aria-hidden="true" /> Open in WhatsApp
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={emailText} label="Copy as email" ghost />
              <span className="text-[0.7rem] text-fg-3">Subject line and letter text, ready to paste into Gmail or Outlook.</span>
            </div>
          </div>
        </Section>
      )}
    </>
  );

  const paper = (
    <Paper paperRef={paperRef} a4>
      <Letterhead org={org} />
      {showDate && (
        <div className="mt-[1.4em] flex flex-wrap justify-between gap-[1em] text-[0.95em]">
          <p>Ref: {d.ref || '—'}</p>
          <p>Date: {longDate(d.date, locale)}</p>
        </div>
      )}
      {cfg.heading && <p className="mt-[1.4em] text-center text-[1.15em] font-[800] tracking-[0.08em] underline underline-offset-[0.3em]">{cfg.heading}</p>}
      {cfg.toBlock && d.to && (
        <div className="mt-[1.3em]">
          <p>To,</p>
          <p className="whitespace-pre-line font-[650]">{d.to}</p>
          {d.toAddress && <p className="whitespace-pre-line text-[#4a4a52]">{d.toAddress}</p>}
        </div>
      )}
      {subject && <p className="mt-[1.2em] font-[750]">Subject: {subject}</p>}
      {isLetterhead && !body ? (
        <p className="mt-[2em] text-center text-[#a1a1aa] print:hidden">Your letter text goes here — or print it blank.</p>
      ) : (
        <Paragraphs text={body} heading={kind === 'experience'} />
      )}
      {(!isLetterhead || body) && (
        <div className="mt-[1.6em] flex flex-wrap items-end justify-between gap-[2em]">
          <div>
            {kind !== 'experience' && <p>Yours sincerely,</p>}
            <p className="font-[650]">For {org.name || 'your organisation'}</p>
            <SignBlock name={org.signName} title={org.signTitle} className="mt-[-0.4em]" />
          </div>
        </div>
      )}
      {cfg.accept && (
        <div className="doc-keep mt-[1.6em] rounded-[0.5em] border border-dashed border-[rgb(14_14_18/0.3)] p-[1em] text-[0.95em]">
          <p className="font-[750]">Acceptance</p>
          <p className="mt-[0.3em]">I accept this offer on the terms set out above.</p>
          <div className="mt-[2.2em] grid grid-cols-3 gap-[1.2em] text-[#63636b]">
            <p className="border-t border-[rgb(14_14_18/0.35)] pt-[0.3em]">Signature</p>
            <p className="border-t border-[rgb(14_14_18/0.35)] pt-[0.3em]">Name</p>
            <p className="border-t border-[rgb(14_14_18/0.35)] pt-[0.3em]">Date</p>
          </div>
        </div>
      )}
      <div className="mt-auto">
        <LetterFooter org={org} />
      </div>
    </Paper>
  );

  return (
    <DocShell
      toolbar={
        showDate ? (
          <>
            <ToolbarText label="Ref." value={d.ref} onChange={(v) => patch({ ref: v })} width="w-32" />
            <ToolbarDate label="Date" value={d.date} onChange={(v) => patch({ date: v })} />
          </>
        ) : null
      }
      editor={editor}
      preview={paper}
      onSample={() => setD(sampleDraft(kind))}
      onNew={
        isLetterhead
          ? undefined
          : () =>
              setD((p) => ({
                ...sampleDraft(kind),
                to: '',
                toAddress: '',
                f: Object.fromEntries(cfg.fields.map((fd) => [fd.key, fd.type === 'select' ? (fd.key === 'currency' ? (p.f.currency ?? 'INR') : fd.options![0]!) : ''])),
                ref: p.ref.replace(/(\d+)$/, (m) => String(Number(m) + 1).padStart(m.length, '0')),
              }))
      }
      onPrint={() => printNode(paperRef.current)}
    />
  );
}
