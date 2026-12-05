'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CopyButton, Field, Panel, ToolFrame } from '../kit';
import { QrBlock } from '../QrBlock';

/** WhatsApp click-to-chat link (D-081): https://wa.me/<country code + number>?text=<message>. */

const CODES = [
  { code: '91', name: 'India' },
  { code: '1', name: 'US / Canada' },
  { code: '44', name: 'United Kingdom' },
  { code: '971', name: 'UAE' },
  { code: '966', name: 'Saudi Arabia' },
  { code: '974', name: 'Qatar' },
  { code: '965', name: 'Kuwait' },
  { code: '968', name: 'Oman' },
  { code: '973', name: 'Bahrain' },
  { code: '61', name: 'Australia' },
  { code: '65', name: 'Singapore' },
  { code: '60', name: 'Malaysia' },
  { code: '977', name: 'Nepal' },
  { code: '880', name: 'Bangladesh' },
  { code: '94', name: 'Sri Lanka' },
  { code: '49', name: 'Germany' },
  { code: '33', name: 'France' },
  { code: '34', name: 'Spain' },
  { code: '39', name: 'Italy' },
  { code: '31', name: 'Netherlands' },
  { code: '7', name: 'Russia' },
  { code: '81', name: 'Japan' },
  { code: '55', name: 'Brazil' },
  { code: '52', name: 'Mexico' },
  { code: '62', name: 'Indonesia' },
  { code: '63', name: 'Philippines' },
  { code: '234', name: 'Nigeria' },
  { code: '27', name: 'South Africa' },
  { code: '20', name: 'Egypt' },
  { code: '90', name: 'Turkey' },
];

export default function WhatsAppLink() {
  const [code, setCode] = useState('91');
  const [phone, setPhone] = useState('91610 98406');
  const [message, setMessage] = useState('Hi! I found you on your website and would like to know more.');

  // Local numbers are often typed with a leading 0 (trunk prefix); wa.me needs it dropped.
  const digits = phone.replace(/\D/g, '').replace(/^0+/, '');
  const full = `${code}${digits}`;
  const ok = digits.length >= 6 && full.length <= 15;
  const link = ok ? `https://wa.me/${full}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''}` : '';
  const button = ok
    ? `<a href="${link}" target="_blank" rel="noopener" style="position:fixed;right:20px;bottom:20px;z-index:999;display:flex;align-items:center;gap:8px;padding:12px 18px;border-radius:999px;background:#25D366;color:#fff;font:600 15px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.2)">Chat on WhatsApp</a>`
    : '';

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_auto]">
        <Panel title="Your WhatsApp details">
          <div className="grid gap-3">
            <div className="grid gap-3 @md:grid-cols-[12rem_minmax(0,1fr)]">
              <Field label="Country code">
                <select className="ui-input" value={code} onChange={(e) => setCode(e.target.value)}>
                  {CODES.map((c) => (
                    <option key={`${c.code}-${c.name}`} value={c.code}>
                      +{c.code} · {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="WhatsApp number" hint={!ok && phone ? 'Enter the number without the country code.' : 'Without the country code; spaces are fine.'}>
                <input className="ui-input" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={(!ok && Boolean(phone)) || undefined} />
              </Field>
            </div>
            <Field label={`Pre-filled message (${message.length} characters)`} hint="Customers can edit it before sending.">
              <textarea className="ui-input !min-h-[5rem] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} />
            </Field>
            {link && (
              <div className="rounded-[0.7rem] border border-line bg-bg p-3">
                <p className="text-[0.7rem] font-semibold text-fg-3">Your link</p>
                <p className="mt-1 break-all font-mono text-[0.75rem]">{link}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <CopyButton text={link} label="Copy link" />
                  <a className="ui-btn ui-btn-ghost" href={link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={14} aria-hidden="true" /> Test it
                  </a>
                </div>
              </div>
            )}
            {button && (
              <div className="rounded-[0.7rem] border border-line bg-bg p-3">
                <p className="text-[0.7rem] font-semibold text-fg-3">Website button (paste before &lt;/body&gt;)</p>
                <pre className="ui-scroll mt-1 max-h-28 whitespace-pre-wrap break-all font-mono text-[0.7rem] text-fg-2">{button}</pre>
                <div className="mt-2">
                  <CopyButton text={button} label="Copy button code" ghost />
                </div>
              </div>
            )}
          </div>
        </Panel>
        <Panel className="flex items-center justify-center">
          <QrBlock value={link} filename={`whatsapp-${full}`} caption={link ? 'Scan to chat on WhatsApp' : undefined} />
        </Panel>
      </div>
    </ToolFrame>
  );
}
