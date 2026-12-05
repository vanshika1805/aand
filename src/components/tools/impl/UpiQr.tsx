'use client';

import { useRef, useState } from 'react';
import { Printer } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Field, NumberInput, Panel, ToolFrame, inr, num, printNode } from '../kit';
import { QrBlock, useQrSvg } from '../QrBlock';

/** UPI QR (D-081): builds the NPCI upi://pay link and draws it as a QR in the browser. */

const VPA = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z][a-zA-Z0-9.\-]{1,64}$/;

/** Percent-encodes a value but keeps "@" as it is, the way NPCI's own UPI link examples are written. */
const enc = (s: string) => encodeURIComponent(s).replace(/%40/g, '@');

export function upiLink(vpa: string, name: string, amount: string, note: string): string {
  const parts = [`pa=${enc(vpa.trim())}`];
  if (name.trim()) parts.push(`pn=${enc(name.trim())}`);
  if (num(amount) > 0) parts.push(`am=${num(amount).toFixed(2)}`);
  parts.push('cu=INR');
  if (note.trim()) parts.push(`tn=${enc(note.trim().slice(0, 80))}`);
  return `upi://pay?${parts.join('&')}`;
}

export default function UpiQr() {
  const [vpa, setVpa] = useState('yourshop@okaxis');
  const [name, setName] = useState('Your Shop Name');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const standRef = useRef<HTMLDivElement>(null);

  const valid = VPA.test(vpa.trim());
  const link = valid ? upiLink(vpa, name, amount, note) : '';
  const standSvg = useQrSvg(link);

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_auto]">
        <Panel title="Payment details">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="UPI ID" hint={!valid && vpa ? 'A UPI ID looks like name@bank, for example shop@okaxis.' : 'Shown in your UPI app’s profile.'}>
              <input className="ui-input" value={vpa} onChange={(e) => setVpa(e.target.value.replace(/\s/g, ''))} aria-invalid={(!valid && Boolean(vpa)) || undefined} spellCheck={false} autoCapitalize="none" />
            </Field>
            <Field label="Payee name" hint="The name payers see.">
              <input className="ui-input" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Fixed amount (optional)" hint="Leave empty so the customer types the amount.">
              <NumberInput value={amount} onChange={setAmount} prefix="₹" placeholder="Any amount" />
            </Field>
            <Field label="Note (optional)" hint="For example an invoice number.">
              <input className="ui-input" value={note} maxLength={80} onChange={(e) => setNote(e.target.value)} />
            </Field>
          </div>
          {link && (
            <div className="mt-4 rounded-[0.7rem] border border-line bg-bg p-3">
              <p className="text-[0.7rem] font-semibold text-fg-3">UPI payment link</p>
              <p className="mt-1 break-all font-mono text-[0.75rem]">{link}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <CopyButton text={link} label="Copy link" ghost />
                <button type="button" className="ui-btn ui-btn-ghost" disabled={!standSvg} onClick={() => printNode(standRef.current, 'sheet')}>
                  <Printer size={14} aria-hidden="true" /> Print counter standee
                </button>
              </div>
            </div>
          )}
          <p className="mt-3 text-[0.7rem] text-fg-3">Scan the code with your own phone and pay ₹1 to yourself before you print or share it.</p>
        </Panel>
        <Panel className="flex items-center justify-center">
          <QrBlock value={link} filename={`upi-qr-${vpa.split('@')[0] || 'code'}`} caption={link ? `Pay ${name || vpa}${num(amount) > 0 ? ` · ${inr(num(amount))}` : ''}` : undefined} />
        </Panel>
      </div>

      {/* Print layout: an A5-style counter standee (hidden on screen, printed on its own) */}
      <div className="hidden">
        <div ref={standRef} className="tool-print-sheet mx-auto flex w-[148mm] flex-col items-center gap-4 rounded-[6mm] border-[1.5mm] border-[#006A94] bg-white p-[10mm] text-center text-[#0e0e12]">
          <p className="text-[9mm] font-[800] leading-tight">{name || 'Scan to pay'}</p>
          <p className="text-[5mm] text-[#4a4a52]">Scan &amp; pay with any UPI app</p>
          <div className={cx('size-[95mm]', '[&>svg]:size-full')} dangerouslySetInnerHTML={{ __html: standSvg ?? '' }} />
          {num(amount) > 0 && <p className="text-[8mm] font-[800]">{inr(num(amount))}</p>}
          <p className="font-mono text-[4.5mm]">{vpa}</p>
          <p className="text-[3.5mm] text-[#63636b]">GPay · PhonePe · Paytm · BHIM · any bank UPI app</p>
        </div>
      </div>
    </ToolFrame>
  );
}
